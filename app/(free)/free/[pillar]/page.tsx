import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPillars, getPillar, findSection, fmtDate, FREE_BASE, SITE_URL, EMAIL_ON, YOUTUBE_CHANNEL } from "@/lib/free";
import CopyEnhancer from "@/components/free/CopyEnhancer";
import CopyForClaude from "@/components/free/CopyForClaude";
import VideoEmbed from "@/components/free/VideoEmbed";
import EditingStyles from "@/components/free/EditingStyles";
import EmailBox from "@/components/free/EmailBox";
import FreeTracker from "@/components/free/FreeTracker";
import { FreeHeader, FreeFooter } from "../../FreeChrome";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPillars().map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }): Promise<Metadata> {
  const p = getPillar((await params).pillar);
  if (!p) return {};
  const url = `${SITE_URL}${FREE_BASE}/${p.slug}`;
  return {
    title: { absolute: `${p.h1} | RikGPT` },
    description: p.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title: p.h1, description: p.description, url, type: "article", modifiedTime: p.checked },
  };
}

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const p = getPillar((await params).pillar);
  if (!p) notFound();
  const keyword = `free/${p.slug}`;
  const others = getPillars().filter((o) => o.slug !== p.slug);
  const keepReading = others.flatMap((o) => o.sections.slice(0, 3).map((s) => ({ o, s }))).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.h1,
    description: p.description,
    datePublished: p.started,
    dateModified: p.checked,
    author: { "@type": "Person", name: "Rik", url: YOUTUBE_CHANNEL.split("?")[0] },
    publisher: { "@type": "Organization", name: "ArtificialMinded", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${FREE_BASE}/${p.slug}`,
  };

  return (
    <div className="fr-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FreeTracker keyword={keyword} />
      <CopyEnhancer keyword={keyword} />
      <FreeHeader />

      <nav className="fr-crumbs" aria-label="Breadcrumb">
        <Link href={FREE_BASE}>All free guides</Link> <span aria-hidden>/</span> <span>{p.title}</span>
      </nav>

      <section className="fr-hero">
        <p className="fr-label">
          Started {fmtDate(p.started)} · Checked {fmtDate(p.checked)} · {p.sections.length} {p.sections.length === 1 ? "section" : "sections"}
        </p>
        <h1>{p.h1}</h1>
        <p className="fr-lede">{p.subline}</p>
        <CopyForClaude prompt={p.copyForClaude} keyword={keyword} />
      </section>

      <div className="fr-intro fr-prose" dangerouslySetInnerHTML={{ __html: p.introHtml }} />

      <aside className="fr-before" aria-label="Before you start">
        <p className="fr-label">Before you start</p>
        <ul>
          {p.before.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </aside>

      {p.video && p.videoTitle && (
        <section aria-label="The video">
          <VideoEmbed id={p.video} title={p.videoTitle} keyword={keyword} />
          <p className="fr-sub">
            The full video on YouTube. <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener">Subscribe to RikGPT</a> for the next one.
          </p>
        </section>
      )}

      <nav className="fr-toc" aria-labelledby="fr-toc-h">
        <p id="fr-toc-h" className="fr-label">Jump to a section ({p.sections.length})</p>
        <ol>
          {p.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      {p.sections.map((s) => (
        <section key={s.id} id={s.id} className="fr-sec">
          <p className="fr-label">
            {(s.video || s.lf) && <span className="fr-from">From the video{s.lf && !["lf39-editing-styles", "lf31-free-video-tools"].includes(s.id) ? ` (long-form ${s.lf})` : ""} · </span>}
            {s.short ? `From short ${s.short} · ` : ""}Added {fmtDate(s.added)} · Checked {fmtDate(s.checked)}
          </p>
          <h2 className="fr-h2">
            <a href={`#${s.id}`} className="fr-anchor">{s.title}</a>
          </h2>
          {s.video && s.videoTitle && (
            <div className="fr-sec-video">
              <VideoEmbed id={s.video} title={s.videoTitle} keyword={`${keyword}#${s.id}`} />
            </div>
          )}
          {s.id === "lf39-editing-styles" && <EditingStyles keyword={keyword} />}
          <div className="fr-prose" dangerouslySetInnerHTML={{ __html: s.html }} />
          {s.id === "lf39-editing-styles" && (
            EMAIL_ON ? <EmailBox source={keyword + "#" + s.id} keyword={keyword} compact /> :
              <p className="fr-sub">For updates, <a href="https://github.com/midcurvelabs/claude-video-editing-skills">open the GitHub repo</a> and select <strong>Watch</strong>.</p>
          )}
          {s.related.length > 0 && (
            <p className="fr-related">
              <span className="fr-label">Related</span>{" "}
              {s.related.map((id, i) => {
                const r = findSection(id);
                if (!r) return null;
                return (
                  <span key={id}>
                    {i > 0 ? " · " : ""}
                    <Link href={`${FREE_BASE}/${r.pillar.slug}#${r.section.id}`}>{r.section.title}</Link>
                  </span>
                );
              })}
            </p>
          )}
        </section>
      ))}

      <section className="fr-today" aria-labelledby="fr-today-h">
        <p id="fr-today-h" className="fr-label">Do this today</p>
        <p>{p.today}</p>
      </section>

      {keepReading.length > 0 && (
        <section aria-labelledby="fr-more-h">
          <h2 id="fr-more-h" className="fr-h2">Keep reading</h2>
          <ul className="fr-cards fr-cards-3">
            {keepReading.map(({ o, s }) => (
              <li key={s.id}>
                <Link href={`${FREE_BASE}/${o.slug}#${s.id}`} className="fr-card">
                  <span className="fr-card-meta"><span>{o.title}</span></span>
                  <span className="fr-card-t">{s.title}</span>
                  <span className="fr-card-s">{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {EMAIL_ON && <EmailBox source={keyword} keyword={keyword} />}
      <FreeFooter />
    </div>
  );
}
