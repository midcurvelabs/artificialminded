#!/usr/bin/env node
// Checks the free guides content (content/free). Run before every commit that touches it:
//   node scripts/free-check.mjs                    check everything
//   node scripts/free-check.mjs add <pillar> <file.md>   copy a new section in, then check everything
// Exit 1 with one line per problem. Format: content/free/README.md.

import { readdirSync, readFileSync, copyFileSync, existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "content", "free");
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9][a-z0-9-]{1,79}$/;
const BANNED = [
  [/—/, "em dash"],
  [/\bviral\b/i, '"viral"'],
  [/grow your account/i, '"grow your account"'],
];
const PILLAR_KEYS = ["title", "h1", "subline", "description", "order", "started", "before", "today", "copy_for_claude"];
const SECTION_KEYS = ["id", "title", "summary", "added", "checked"];

function frontmatter(raw) {
  const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const data = {};
  const lines = m[1].split("\n");
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([a-z0-9_]+):\s?(.*)$/);
    if (!kv) {
      if (lines[i].trim()) data.__bad = lines[i];
      continue;
    }
    if (kv[2].trim() === "|") {
      const block = [];
      while (i + 1 < lines.length && (lines[i + 1].startsWith("  ") || lines[i + 1].trim() === "")) block.push(lines[++i]);
      data[kv[1]] = block.join("\n").trim();
    } else data[kv[1]] = kv[2].trim();
  }
  return { data, body: m[2] };
}

if (process.argv[2] === "add") {
  const [, , , pillar, file] = process.argv;
  if (!pillar || !file) {
    console.error("usage: free-check.mjs add <pillar> <file.md>");
    process.exit(2);
  }
  const dest = path.join(ROOT, pillar);
  if (!existsSync(path.join(dest, "_pillar.md"))) {
    console.error(`no pillar "${pillar}" (expected ${dest}/_pillar.md)`);
    process.exit(2);
  }
  const target = path.join(dest, path.basename(file));
  if (existsSync(target)) {
    console.error(`${path.basename(file)} already exists in ${pillar}; edit it in place instead`);
    process.exit(2);
  }
  copyFileSync(file, target);
  console.log(`added ${pillar}/${path.basename(file)}`);
}

const problems = [];
const ids = new Map();
const longForms = new Map();
const uploads = new Map();
const relatedRefs = []; // [file, id] pairs, resolved after every section is read
let startHere = 0;
const orders = new Set();

for (const pillar of readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  const dir = path.join(ROOT, pillar);
  const files = readdirSync(dir).filter((n) => n.endsWith(".md"));
  if (!files.includes("_pillar.md")) {
    problems.push(`${pillar}: missing _pillar.md`);
    continue;
  }
  for (const n of files) {
    const rel = `${pillar}/${n}`;
    const raw = readFileSync(path.join(dir, n), "utf8");
    for (const [re, what] of BANNED) if (re.test(raw)) problems.push(`${rel}: contains ${what}`);
    const fm = frontmatter(raw);
    if (!fm) {
      problems.push(`${rel}: missing --- frontmatter`);
      continue;
    }
    const { data, body } = fm;
    if (data.__bad) problems.push(`${rel}: bad frontmatter line "${data.__bad}"`);
    if (n === "_pillar.md") {
      for (const k of PILLAR_KEYS) if (!data[k]) problems.push(`${rel}: "${k}" is required`);
      if (data.started && !DATE.test(data.started)) problems.push(`${rel}: started must be YYYY-MM-DD`);
      if (data.video && !data.video_title) problems.push(`${rel}: video needs video_title`);
      if (data.video && !/^[A-Za-z0-9_-]{11}$/.test(data.video)) problems.push(`${rel}: video must be an 11-character YouTube id`);
      if (data.description && (data.description.length < 70 || data.description.length > 170))
        problems.push(`${rel}: description is ${data.description.length} chars (aim for 140 to 160)`);
      if (data.copy_for_claude && !data.copy_for_claude.includes(`/free/${pillar}`))
        problems.push(`${rel}: copy_for_claude must point at /free/${pillar}`);
      if (orders.has(data.order)) problems.push(`${rel}: order ${data.order} is used twice`);
      orders.add(data.order);
      continue;
    }
    for (const k of SECTION_KEYS) if (!data[k]) problems.push(`${rel}: "${k}" is required`);
    if (data.id && (!ID.test(data.id) || `${data.id}.md` !== n)) problems.push(`${rel}: id must equal the file name, lowercase and hyphens`);
    if (data.id && ids.has(data.id)) problems.push(`${rel}: id "${data.id}" also used in ${ids.get(data.id)}`);
    if (data.id) ids.set(data.id, rel);
    for (const k of ["added", "checked"]) if (data[k] && !DATE.test(data[k])) problems.push(`${rel}: ${k} must be YYYY-MM-DD`);
    if (data.added && data.checked && data.checked < data.added) problems.push(`${rel}: checked is before added`);
    if (data.summary && data.summary.length > 140) problems.push(`${rel}: summary is ${data.summary.length} chars (max 140)`);
    if (data.start_here === "true") startHere++;
    if (data.video || data.lf) {
      // A pending long-form is registered by its LF number, with optional private matching hints.
      if (data.lf) {
        const label = data.lf.padStart(2, "0");
        if (longForms.has(label)) problems.push(`${rel}: LF${label} also used in ${longForms.get(label)}`);
        longForms.set(label, rel);
      }
      if (data.video_title && !data.video) problems.push(`${rel}: video_title needs a public video`);
      for (const key of ["opening_sha256", "upload_sha256"]) {
        if (key in data && !/^[a-f0-9]{64}$/.test(data[key])) problems.push(`${rel}: malformed ${key}`);
      }
      if (data.upload_sha256) {
        if (uploads.has(data.upload_sha256)) problems.push(`${rel}: upload already used in ${uploads.get(data.upload_sha256)}`);
        uploads.set(data.upload_sha256, rel);
      }
      if (data.video && !/^[A-Za-z0-9_-]{11}$/.test(data.video)) problems.push(`${rel}: video must be an 11-character YouTube id`);
      if (data.video && !data.video_title) problems.push(`${rel}: video needs video_title`);
      if (!data.lf || !/^\d{1,3}$/.test(data.lf)) problems.push(`${rel}: a long-form section needs lf (the long-form number, e.g. 20)`);
      if (data.id && data.lf && !data.id.startsWith(`lf${data.lf.padStart(2, "0")}-`)) problems.push(`${rel}: a long-form section id must start with lf${data.lf.padStart(2, "0")}-`);
      if (!/^```prompt/m.test(body) && data.no_prompt !== "true") problems.push(`${rel}: a long-form section needs a prompt block (or no_prompt: true for a tour or setup section)`);
    }
    if (data.related) for (const r of data.related.split(",").map((x) => x.trim()).filter(Boolean)) relatedRefs.push([rel, r]);
    if (/^##\s/m.test(body.replace(/```[\s\S]*?```/g, ""))) problems.push(`${rel}: use ### for sub-heads; the template renders the ## title`);
    if (!body.trim()) problems.push(`${rel}: empty body`);
    const fences = (body.match(/^```/gm) || []).length;
    if (fences % 2) problems.push(`${rel}: unclosed code fence`);
  }
}
for (const [rel, r] of relatedRefs) if (!ids.has(r)) problems.push(`${rel}: related id "${r}" does not exist`);
if (startHere > 5) problems.push(`start_here is set on ${startHere} sections (max 5)`);

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`free content OK: ${ids.size} sections, ${orders.size} pillars`);
