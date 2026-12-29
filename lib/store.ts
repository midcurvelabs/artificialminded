// Lead and deletion-request storage.
// A private PostgREST endpoint or the existing Supabase adapter. Never fall through
// to another backend on a partial configuration or a failed write.

import { promises as fs } from "node:fs";
import path from "node:path";

export type LeadRow = {
  email: string;
  consent_text: string;
  consent_version: string;
  consent_ip: string | null;
  consent_user_agent: string | null;
  consent_source_url: string | null;
  consented_at: string;
  marketing_consent: boolean;
  source: string; // "owner-test", "free", "free/<pillar>#<section>", or "sprint"
  role_tag: string | null; // Q1 answer or contact name
  team_size: string | null; // Q2 answer or team size
  result: string | null; // Owner Test result slug, null for free/sprint
  answers: Record<string, number | string>;
};

export type DeletionRow = { token: string; email: string; expires_at: string; completed_at?: string | null };

const SB_URL = process.env.SUPABASE_URL?.trim();
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const AM_URL = process.env.AM_STORE_URL?.trim().replace(/\/+$/, "");
const AM_TOKEN = process.env.AM_STORE_TOKEN?.trim();
const PRIVATE = Boolean(AM_URL || AM_TOKEN);
const LOCAL = process.env.NODE_ENV === "development" && !process.env.VERCEL && !SB_URL && !SB_KEY && !PRIVATE;
const endpoint = PRIVATE ? AM_URL : SB_URL && SB_URL + "/rest/v1";
const key = PRIVATE ? AM_TOKEN : SB_KEY;
const safeUrl = !PRIVATE || AM_URL === "https://dm.artificialminded.com/_am/v1" ||
  (process.env.NODE_ENV === "test" && /^http:\/\/127\.0\.0\.1:\d+$/.test(AM_URL ?? ""));
function writerValid() {
  if (!PRIVATE || process.env.NODE_ENV === "test") return true;
  try {
    const claims = JSON.parse(Buffer.from((AM_TOKEN || "").split(".")[1], "base64url").toString("utf8"));
    return claims.role === "am_writer" && claims.aud === "am-enquiries" && claims.exp * 1000 > Date.now() + 60000;
  } catch {
    return false;
  }
}
// Expiry is an availability hint. PostgREST verifies the signature and enforces the grants.
export const CAN_STORE = LOCAL || Boolean(endpoint && key && safeUrl && writerValid());
const DATA_DIR = path.join(process.cwd(), ".data");

function requestStore(pathAndQuery: string, init: RequestInit = {}) {
  if (!CAN_STORE || !endpoint || !key || !writerValid()) throw new Error("Storage unavailable");
  return fetch(`${endpoint}/${pathAndQuery}`, {
    ...init,
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
    headers: {
      ...(!PRIVATE && { apikey: key }),
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
      ...(init.headers || {}),
    },
  });
}

async function readJsonl<T>(file: string): Promise<T[]> {
  try {
    const text = await fs.readFile(path.join(DATA_DIR, file), "utf8");
    return text.split("\n").filter(Boolean).map((l) => JSON.parse(l) as T);
  } catch {
    return [];
  }
}

async function writeJsonl<T>(file: string, rows: T[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(path.join(DATA_DIR, file), rows.map((r) => JSON.stringify(r)).join("\n") + (rows.length ? "\n" : ""));
}

export async function saveLead(row: LeadRow) {
  if (!LOCAL) {
    const res = await requestStore("am_leads", { method: "POST", body: JSON.stringify(row), headers: { prefer: "return=minimal" } });
    if (res.status !== 201) throw new Error(`store insert failed: ${res.status}`);
    return;
  }
  const rows = await readJsonl<LeadRow>("leads.jsonl");
  rows.push(row);
  await writeJsonl("leads.jsonl", rows);
}

export async function saveDeletionRequest(row: DeletionRow) {
  if (!LOCAL) {
    const res = await requestStore("am_deletion_requests", { method: "POST", body: JSON.stringify(row), headers: { prefer: "return=minimal" } });
    if (res.status !== 201) throw new Error(`store insert failed: ${res.status}`);
    return;
  }
  const rows = await readJsonl<DeletionRow>("deletion_requests.jsonl");
  rows.push(row);
  await writeJsonl("deletion_requests.jsonl", rows);
}

// Confirms a deletion token and erases every lead row for that email. Does not expose the address to the caller.
export async function confirmDeletion(token: string): Promise<boolean> {
  if (PRIVATE) {
    const res = await requestStore("rpc/confirm_deletion", {
      method: "POST",
      body: JSON.stringify({ confirmation: token }),
    });
    if (!res.ok) throw new Error("Deletion failed");
    const deleted: unknown = await res.json();
    if (typeof deleted !== "boolean") throw new Error("Deletion unconfirmed");
    return deleted;
  }
  const now = new Date().toISOString();
  if (!LOCAL) {
    const res = await requestStore(`am_deletion_requests?token=eq.${encodeURIComponent(token)}&select=*`);
    if (!res.ok) throw new Error("Deletion lookup failed");
    const [req] = (await res.json()) as DeletionRow[];
    if (!req || req.completed_at || req.expires_at < now) return false;
    // Both routes normalize to lowercase. Never treat an address as an ilike pattern.
    const del = await requestStore(`am_leads?email=eq.${encodeURIComponent(req.email)}`, { method: "DELETE" });
    if (del.status !== 204) throw new Error(`supabase delete failed: ${del.status}`);
    const completed = await requestStore(`am_deletion_requests?token=eq.${encodeURIComponent(token)}&select=completed_at`, {
      method: "PATCH",
      headers: { prefer: "return=representation" },
      body: JSON.stringify({ completed_at: now }),
    });
    if (!completed.ok || !(await completed.json())[0]?.completed_at) throw new Error("Deletion completion failed");
    return true;
  }
  const reqs = await readJsonl<DeletionRow>("deletion_requests.jsonl");
  const req = reqs.find((r) => r.token === token);
  if (!req || req.completed_at || req.expires_at < now) return false;
  const leads = await readJsonl<LeadRow>("leads.jsonl");
  await writeJsonl("leads.jsonl", leads.filter((l) => l.email.toLowerCase() !== req.email.toLowerCase()));
  req.completed_at = now;
  await writeJsonl("deletion_requests.jsonl", reqs);
  return true;
}

export const PRIVATE_STORE = PRIVATE;
export async function optoutOperation(operation: "issue_optout" | "confirm_optout", data: Record<string, string>) {
  if (!PRIVATE) throw new Error("Unsubscribe unavailable");
  const res = await requestStore("rpc/" + operation, { method: "POST", body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Unsubscribe failed");
  const result: unknown = await res.json();
  if (typeof result !== "boolean") throw new Error("Unsubscribe unconfirmed");
  return result;
}
