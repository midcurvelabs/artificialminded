import type { Metadata } from "next";
import Link from "next/link";
import { getPillars, fmtDate, STANDALONE, FREE_BASE, SITE_URL, EMAIL_ON } from "@/lib/free";
import FreeList, { type Card } from "@/components/free/FreeList";
import EmailBox from "@/components/free/EmailBox";
import FreeTracker from "@/components/free/FreeTracker";
import { FreeHeader, FreeFooter } from "../FreeChrome";

export const metadata: Metadata = {
  title: { absolute: "Free Claude guides, skills and prompts | RikGPT" },
  description:
    "Every free guide from RikGPT: edit videos with Claude, free Claude Code skills and tools, copy-paste prompts and setups. No email needed.",
  alternates: { canonical: `${SITE_URL}${FREE_BASE}` },
  robots: { index: true, follow: true },
  openGraph: { title: "Every free guide I've made | RikGPT", url: `${SITE_URL}${FREE_BASE}`, type: "website" },
};

export default function FreeIndex() {
  const pillars = getPillars();
  const cards: Card[] = [
    ...pillars.flatMap((p) =>
      p.sections.map((s) => ({
        href: `${FREE_BASE}/${p.slug}#${s.id}`,
        title: s.title,
        summary: s.summary,
        pillar: p.slug,
        pillarTitle: p.title,
        added: s.added,
        addedLabel: fmtDate(s.added),
        video: Boolean(s.video),
        fromVideo: Boolean(s.video || s.lf),
      })),
    ),
    ...STANDALONE.map((g) => ({
      href: g.href,
      title: g.title,
      summary: g.summary,
      pillar: "more",
      pillarTitle: g.label,
      added: g.added,
      addedLabel: fmtDate(g.added),
      video: false,
    })),
  ];
  const total = cards.length;
  const checked = pillars.map((p) => p.checked).sort().at(-1);
  const starts = pillars.flatMap((p) => p.sections.filter((s) => s.startHere).map((s) => ({ p, s }))).slice(0, 5);
  const chips = [...pillars.map((p) => ({ slug: p.slug, title: p.title })), { slug: "more", title: "Systems" }];

  return (
    <div className="fr-wrap">
      <FreeTracker keyword="free" />
      <FreeHeader />

      <section className="fr-hero">
        <p className="fr-label">
          {total} free guides{checked ? ` · links checked ${fmtDate(checked)}` : ""}
        </p>
        <h1>Every free guide I've made</h1>
        <p className="fr-lede">Claude, agents and video editing. The prompts, skills and setups from my videos. Always free, no email needed.</p>
        {EMAIL_ON && <EmailBox source="free" keyword="free" compact />}
      </section>

      <section aria-labelledby="fr-guides-h">
        <h2 id="fr-guides-h" className="fr-h2">The complete guides</h2>
        <ul className="fr-pillars">
          {pillars.map((p) => (
            <li key={p.slug}>
              <Link href={`${FREE_BASE}/${p.slug}`} className="fr-pillar">
                <span className="fr-label">{p.sections.length} {p.sections.length === 1 ? "section" : "sections"}{p.video ? " · with video" : ""}</span>
                <span className="fr-pillar-t">{p.h1}</span>
                <span className="fr-card-s">{p.subline}</span>
                <span className="fr-arrow" aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {starts.length > 0 && (
        <section aria-labelledby="fr-start-h">
          <h2 id="fr-start-h" className="fr-h2">New here? Start with these</h2>
          <ol className="fr-start">
            {starts.map(({ p, s }, i) => (
              <li key={s.id}>
                <Link href={`${FREE_BASE}/${p.slug}#${s.id}`}>
                  <span className="fr-n">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <b>{s.title}</b>
                    <span className="fr-card-s">{s.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      <FreeList cards={cards} chips={chips} />

      {EMAIL_ON && <EmailBox source="free" keyword="free" />}
      <FreeFooter />
    </div>
  );
}
