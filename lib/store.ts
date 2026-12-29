// Lead and deletion-request storage.
// With SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY set (Rik adds them), rows go to the tables in
// supabase/migrations/0001_artificialminded_leads.sql. Only offline development may use .data/*.jsonl.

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
const LOCAL = process.env.NODE_ENV === "development" && !process.env.VERCEL && !SB_URL && !SB_KEY;
export const CAN_STORE = LOCAL || Boolean(SB_URL && SB_KEY);
const DATA_DIR = path.join(process.cwd(), ".data");

function sb(pathAndQuery: string, init: RequestInit = {}) {
  if (!SB_URL || !SB_KEY) throw new Error("Storage unavailable");
  return fetch(`${SB_URL}/rest/v1/${pathAndQuery}`, {
    ...init,
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
    headers: {
      apikey: SB_KEY,
      authorization: `Bearer ${SB_KEY}`,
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
    const res = await sb("am_leads", { method: "POST", body: JSON.stringify(row), headers: { prefer: "return=minimal" } });
    if (res.status !== 201) throw new Error(`supabase insert failed: ${res.status}`);
    return;
  }
  const rows = await readJsonl<LeadRow>("leads.jsonl");
  rows.push(row);
  await writeJsonl("leads.jsonl", rows);
}

export async function saveDeletionRequest(row: DeletionRow) {
  if (!LOCAL) {
    const res = await sb("am_deletion_requests", { method: "POST", body: JSON.stringify(row), headers: { prefer: "return=minimal" } });
    if (res.status !== 201) throw new Error(`supabase insert failed: ${res.status}`);
    return;
  }
  const rows = await readJsonl<DeletionRow>("deletion_requests.jsonl");
  rows.push(row);
  await writeJsonl("deletion_requests.jsonl", rows);
}

// Confirms a deletion token and erases every lead row for that email. Returns the email, or null.
export async function confirmDeletion(token: string): Promise<string | null> {
  const now = new Date().toISOString();
  if (!LOCAL) {
    const res = await sb(`am_deletion_requests?token=eq.${encodeURIComponent(token)}&select=*`);
    if (!res.ok) throw new Error("Deletion lookup failed");
    const [req] = (await res.json()) as DeletionRow[];
    if (!req || req.completed_at || req.expires_at < now) return null;
    // Both routes normalize to lowercase. Never treat an address as an ilike pattern.
    const del = await sb(`am_leads?email=eq.${encodeURIComponent(req.email)}`, { method: "DELETE" });
    if (del.status !== 204) throw new Error(`supabase delete failed: ${del.status}`);
    const completed = await sb(`am_deletion_requests?token=eq.${encodeURIComponent(token)}&select=completed_at`, {
      method: "PATCH",
      headers: { prefer: "return=representation" },
      body: JSON.stringify({ completed_at: now }),
    });
    if (!completed.ok || !(await completed.json())[0]?.completed_at) throw new Error("Deletion completion failed");
    return req.email;
  }
  const reqs = await readJsonl<DeletionRow>("deletion_requests.jsonl");
  const req = reqs.find((r) => r.token === token);
  if (!req || req.completed_at || req.expires_at < now) return null;
  const leads = await readJsonl<LeadRow>("leads.jsonl");
  await writeJsonl("leads.jsonl", leads.filter((l) => l.email.toLowerCase() !== req.email.toLowerCase()));
  req.completed_at = now;
  await writeJsonl("deletion_requests.jsonl", reqs);
  return req.email;
}
