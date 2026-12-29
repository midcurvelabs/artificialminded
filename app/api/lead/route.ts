import { NextResponse } from "next/server";
import { GAPS, QUESTIONS, RESULT_SLUGS, type GapId } from "@/lib/owner-test";
import { sendMail } from "@/lib/mail";
import {
  CONSENT_TEXT,
  CONSENT_VERSION,
  FREE_CONSENT_TEXT,
  FREE_CONSENT_VERSION,
  SPRINT_CONSENT_TEXT_EN,
  SPRINT_CONSENT_TEXT_NL,
  SPRINT_CONSENT_VERSION,
} from "@/lib/consent";
import { CONTACT_EMAIL } from "@/lib/site";
import { makeOptout } from "@/lib/unsubscribe";
import { PRIVATE_STORE, saveLead } from "@/lib/store";

// POST /api/lead  body: { email, consent: true, result, answers, sourceUrl }
// or, from the free guides hub: { email, consent: true, kind: "free", source, sourceUrl }
// Stores the email with its consent record. Refuses without the ticked consent box.

const EMAIL = /^[^\s@<>"'&]+@[^\s@<>"'&]+\.[^\s@<>"'&]+$/;

export async function POST(req: Request) {
  let body: any;
  try {
    const text = await req.text();
    if (text.length > 4000) return NextResponse.json({ error: "Too large" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (body?.consent !== true) return NextResponse.json({ error: "Please tick the consent box." }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || null;

  // Free guides hub signup (/free). No result, no answers, its own consent wording.
  if (body?.kind === "free") {
    const source = String(body?.source ?? "");
    if (!/^free(\/[a-z0-9-]{1,80}(#[a-z0-9-]{1,80})?)?$/.test(source)) {
      return NextResponse.json({ error: "Bad request" }, { status: 400 });
    }
    try {
      await saveLead({
        email,
        consent_text: FREE_CONSENT_TEXT,
        consent_version: FREE_CONSENT_VERSION,
        consent_ip: ip,
        consent_user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
        consent_source_url: typeof body?.sourceUrl === "string" ? body.sourceUrl.slice(0, 300) : null,
        consented_at: new Date().toISOString(),
        marketing_consent: true,
        source,
        role_tag: null,
        team_size: null,
        result: null,
        answers: {},
      });
    } catch {
      console.error("[lead:free]");
      return NextResponse.json({ error: "Could not save. Please try again." }, { status: 503 });
    }
    // Capture only (Rik, 15 Dec 2026: "use defaults"): no welcome email until Rik approves its text.
    return NextResponse.json({ ok: true });
  }

  // 1-Day Team AI Sprint date request (/sprint). Logs consent + emails Rik if Resend is configured.
  if (body?.kind === "sprint") {
    const lang = body?.lang === "en" ? "en" : "nl";
    const name = String(body?.name ?? "").trim().slice(0, 120);
    const agency = String(body?.agency ?? "").trim().slice(0, 140);
    const teamSize = String(body?.teamSize ?? "").trim().slice(0, 40);
    const format = String(body?.format ?? "full-day-remote").trim().slice(0, 60);
    const bottleneck = String(body?.bottleneck ?? "").trim().slice(0, 600);
    if (!name || !agency) {
      return NextResponse.json(
        { error: lang === "nl" ? "Vul je naam en agency in." : "Please enter your name and agency." },
        { status: 400 },
      );
    }
    try {
      await saveLead({
        email,
        consent_text: lang === "nl" ? SPRINT_CONSENT_TEXT_NL : SPRINT_CONSENT_TEXT_EN,
        consent_version: SPRINT_CONSENT_VERSION,
        consent_ip: ip,
        consent_user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
        consent_source_url: typeof body?.sourceUrl === "string" ? body.sourceUrl.slice(0, 300) : null,
        consented_at: new Date().toISOString(),
        marketing_consent: false,
        source: `sprint:${lang}`,
        role_tag: name,
        team_size: teamSize || null,
        result: format,
        answers: { name, agency, teamSize, format, bottleneck, lang },
      });
    } catch {
      console.error("[lead:sprint]");
      return NextResponse.json(
        { error: lang === "nl" ? "Opslaan mislukt. Probeer opnieuw of boek direct via de kalender." : "Could not save. Please try again or book directly on the calendar." },
        { status: 503 },
      );
    }
    try {
      const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] || c));
      await sendMail(
        process.env.AM_NOTIFY_TO?.trim() || CONTACT_EMAIL,
        `AI Sprint request: ${agency} (${name})`,
        `<p><strong>Name:</strong> ${esc(name)}</p>
         <p><strong>Email:</strong> ${esc(email)}</p>
         <p><strong>Agency:</strong> ${esc(agency)}</p>
         <p><strong>Team size:</strong> ${esc(teamSize || "n/a")}</p>
         <p><strong>Format:</strong> ${esc(format)}</p>
         <p><strong>Bottleneck:</strong> ${esc(bottleneck || "n/a")}</p>
         <p><strong>Lang:</strong> ${lang}</p>`,
        email,
      );
    } catch {
      console.error("[lead:sprint:mail]");
      return NextResponse.json({ ok: true, mailAccepted: false });
    }
    return NextResponse.json({ ok: true, mailAccepted: true });
  }

  const result = String(body?.result ?? "");
  if (!RESULT_SLUGS.includes(result)) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  // Keep only valid answer indexes for known questions.
  const answers: Record<string, number> = {};
  for (const q of QUESTIONS) {
    const v = body?.answers?.[q.id];
    if (Number.isInteger(v) && v >= 0 && v < q.options.length) answers[q.id] = v;
  }

  try {
    await saveLead({
      email,
      consent_text: CONSENT_TEXT,
      consent_version: CONSENT_VERSION,
      consent_ip: ip,
      consent_user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
      consent_source_url: typeof body?.sourceUrl === "string" ? body.sourceUrl.slice(0, 300) : null,
      consented_at: new Date().toISOString(),
      marketing_consent: true,
      source: "owner-test",
      role_tag: answers.q1 !== undefined ? QUESTIONS[0].options[answers.q1].label : null,
      team_size: answers.q2 !== undefined ? QUESTIONS[1].options[answers.q2].label : null,
      result,
      answers,
    });
  } catch {
    console.error("[lead]");
    return NextResponse.json({ error: "Could not save. You can still see your result." }, { status: 503 });
  }

  // Send the result. A mail failure never blocks the result page.
  const base = process.env.NEXT_PUBLIC_BASE_URL || new URL(req.url).origin;
  const href = typeof body?.href === "string" ? body.href : "";
  const resultPath = /^\/result\/[a-z0-9-]+(\?[a-z0-9=&-]*)?$/.test(href) ? href : `/result/${result}`;
  const gap = GAPS[result.replace(/^(ai|content)-/, "") as GapId];
  const lines = gap
    ? `<p><strong>${gap.name}.</strong> ${gap.line}</p><p>First fix: ${gap.fix}</p>`
    : result === "fine"
      ? "<p>Your setup is mostly sound. Keep a scoreboard of follows and leads per post, 7 days after posting.</p>"
      : "<p>Both of your tracks tied. Your full result is on the page below.</p>";
  try {
    const action = PRIVATE_STORE ? await makeOptout(email, base) : null;
    if (PRIVATE_STORE && !action) throw new Error("Could not issue link");
    await sendMail(
      email,
      "Your Owner Test result",
      `${lines}<p><a href="${base}${resultPath}">See your result page</a></p>
       <p>ArtificialMinded · <a href="${action?.link ?? base + "/unsubscribe"}">Unsubscribe</a> · <a href="${base}/delete-my-data">Delete my data</a></p>`,
      undefined, action?.headers,
    );
  } catch {
    console.error("[lead:mail]");
    return NextResponse.json({ ok: true, mailAccepted: false });
  }
  return NextResponse.json({ ok: true, mailAccepted: true });
}
