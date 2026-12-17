// Free guides hub (/free). Reads content/free/<pillar>/_pillar.md and <section>.md at build time.
// Format: content/free/README.md. Spec: rik-docs 02_projects/RikGPT/lead-magnets/2026-12-15-free-guides-hub-spec.md.

import { readdirSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";

export const FREE_BASE = "/free";
// The primary host: artificialminded.com redirects to www.
export const SITE_URL = "https://www.artificialminded.com";
// Signups need somewhere to go. Without the Supabase keys in Vercel, /api/lead would try to write a
// local file (read-only on Vercel) and fail, so the email boxes stay hidden until Rik adds the keys.
export const EMAIL_ON = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) || process.env.NODE_ENV !== "production";

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@rikgpt?sub_confirmation=1";

export type Section = {
  id: string;
  pillar: string;
  title: string;
  summary: string;
  short: string | null;
  dmWord: string | null;
  added: string;
  checked: string;
  startHere: boolean;
  // Long-form sections only: the video the section comes from.
  video: string | null;
  videoTitle: string | null;
  lf: string | null; // long-form number, e.g. "20"
  related: string[]; // ids of related sections (resolved at render time)
  html: string;
};

export type Pillar = {
  slug: string;
  title: string;
  h1: string;
  subline: string;
  description: string;
  order: number;
  started: string;
  checked: string; // newest section check
  video: string | null;
  videoTitle: string | null;
  before: string[];
  today: string;
  copyForClaude: string;
  introHtml: string;
  sections: Section[]; // newest first
};

const ROOT = path.join(process.cwd(), "content", "free");
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9][a-z0-9-]{1,79}$/;

// key: value lines, plus `key: |` blocks indented by two spaces. Nothing else.
export function parseFrontmatter(raw: string, file: string): { data: Record<string, string>; body: string } {
  const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing --- frontmatter`);
  const data: Record<string, string> = {};
  const lines = m[1].split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    const kv = line.match(/^([a-z0-9_]+):\s?(.*)$/);
    if (!kv) throw new Error(`${file}: bad frontmatter line "${line}"`);
    const [, key, value] = kv;
    if (value.trim() === "|") {
      const block: string[] = [];
      while (i + 1 < lines.length && (lines[i + 1].startsWith("  ") || lines[i + 1].trim() === "")) {
        block.push(lines[++i].replace(/^ {2}/, ""));
      }
      data[key] = block.join("\n").trim();
    } else {
      data[key] = value.trim().replace(/^"(.*)"$/, "$1");
    }
  }
  return { data, body: m[2].trim() };
}

function need(data: Record<string, string>, key: string, file: string): string {
  const v = data[key];
  if (!v) throw new Error(`${file}: "${key}" is required`);
  return v;
}

function needDate(data: Record<string, string>, key: string, file: string): string {
  const v = need(data, key, file);
  if (!DATE.test(v)) throw new Error(`${file}: "${key}" must be YYYY-MM-DD`);
  return v;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Markdown renderer: prompts and code get a copy box (buttons are added by components/free/CopyEnhancer),
// external links open in a new tab, ### headings get an anchor id.
function makeMarked(prefix: string) {
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      code({ text, lang }: Tokens.Code) {
        const kind = (lang || "").trim().toLowerCase();
        if (kind === "prompt") {
          const long = text.split("\n").length > 8;
          return `<div class="fr-box fr-prompt${long ? " fr-long" : ""}" data-copy><div class="fr-box-head"><span>Prompt</span></div><pre><code>${esc(text)}</code></pre></div>`;
        }
        return `<div class="fr-box fr-code" data-copy><div class="fr-box-head"><span>${esc(kind || "code")}</span></div><pre><code>${esc(text)}</code></pre></div>`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        const ext = /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);
        const t = title ? ` title="${esc(title)}"` : "";
        return `<a href="${esc(href)}"${t}${ext ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>`;
      },
      heading({ tokens, depth }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        const plain = inner.replace(/<[^>]+>/g, "");
        const id = `${prefix}-${plain.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 90);
        const level = Math.min(Math.max(depth, 3), 4);
        return `<h${level} id="${id}">${inner}</h${level}>`;
      },
      table(token: Tokens.Table) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="fr-table"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });
  return md;
}

function render(body: string, prefix: string): string {
  return makeMarked(prefix).parse(body, { async: false }) as string;
}

function loadPillar(slug: string): Pillar {
  const dir = path.join(ROOT, slug);
  const pFile = path.join(dir, "_pillar.md");
  const { data, body } = parseFrontmatter(readFileSync(pFile, "utf8"), `${slug}/_pillar.md`);
  const f = `${slug}/_pillar.md`;

  const sections: Section[] = readdirSync(dir)
    .filter((n) => n.endsWith(".md") && n !== "_pillar.md")
    .map((n) => {
      const file = `${slug}/${n}`;
      const s = parseFrontmatter(readFileSync(path.join(dir, n), "utf8"), file);
      const id = need(s.data, "id", file);
      if (!ID.test(id) || `${id}.md` !== n) throw new Error(`${file}: id must match the file name and be lowercase-hyphen`);
      return {
        id,
        pillar: slug,
        title: need(s.data, "title", file),
        summary: need(s.data, "summary", file),
        short: s.data.short || null,
        dmWord: s.data.dm_word || null,
        added: needDate(s.data, "added", file),
        checked: needDate(s.data, "checked", file),
        startHere: s.data.start_here === "true",
        video: s.data.video || null,
        videoTitle: s.data.video_title || null,
        lf: s.data.lf || null,
        related: (s.data.related || "").split(",").map((x) => x.trim()).filter(Boolean),
        html: render(s.body, id),
      };
    })
    .sort((a, b) => (a.added === b.added ? a.id.localeCompare(b.id) : b.added.localeCompare(a.added)));

  const checked = sections.map((s) => s.checked).sort().at(-1) ?? needDate(data, "started", f);

  return {
    slug,
    title: need(data, "title", f),
    h1: need(data, "h1", f),
    subline: need(data, "subline", f),
    description: need(data, "description", f),
    order: Number(need(data, "order", f)),
    started: needDate(data, "started", f),
    checked,
    video: data.video || null,
    videoTitle: data.video_title || null,
    before: need(data, "before", f).split("\n").map((l) => l.replace(/^[-*]\s*/, "").trim()).filter(Boolean),
    today: need(data, "today", f),
    copyForClaude: need(data, "copy_for_claude", f),
    introHtml: render(body, slug),
    sections,
  };
}

let cache: Pillar[] | null = null;

export function getPillars(): Pillar[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  if (!existsSync(ROOT)) return [];
  const pillars = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(path.join(ROOT, d.name, "_pillar.md")))
    .map((d) => loadPillar(d.name))
    .sort((a, b) => a.order - b.order);
  const ids = new Set<string>();
  for (const p of pillars)
    for (const s of p.sections) {
      if (ids.has(s.id)) throw new Error(`duplicate section id "${s.id}"`);
      ids.add(s.id);
    }
  cache = pillars;
  return pillars;
}

export function getPillar(slug: string): Pillar | undefined {
  return getPillars().find((p) => p.slug === slug);
}

// Find a section by id across all pillars (for "Related" links).
export function findSection(id: string): { pillar: Pillar; section: Section } | undefined {
  for (const pillar of getPillars()) {
    const section = pillar.sections.find((s) => s.id === id);
    if (section) return { pillar, section };
  }
  return undefined;
}

export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// Standalone guides that live outside the pillars (React magnet pages, sent by DM words).
export const STANDALONE = [
  {
    href: "/brief",
    title: "One prompt is a lie. Here's the brief and the critic.",
    summary: "The 10-section brief template and critic rules behind every RikGPT motion graphic.",
    added: "2026-11-22",
    label: "From the video",
  },
  {
    href: "/system",
    title: "The Claude Edit System",
    summary: "Grok writes, I film, Claude edits. The real pipeline behind the RikGPT shorts in eight steps.",
    added: "2026-10-25",
    label: "System",
  },
];
