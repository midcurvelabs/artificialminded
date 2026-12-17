"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type Card = {
  href: string;
  title: string;
  summary: string;
  pillar: string; // pillar slug, or "more"
  pillarTitle: string;
  added: string; // YYYY-MM-DD
  addedLabel: string;
  video: boolean;
  fromVideo?: boolean; // a long-form section
};

type Sort = "newest" | "az";

export default function FreeList({ cards, chips }: { cards: Card[]; chips: { slug: string; title: string }[] }) {
  const [pillar, setPillar] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("newest");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = cards.filter(
      (c) =>
        (pillar === "all" || c.pillar === pillar) &&
        (!needle || `${c.title} ${c.summary} ${c.pillarTitle}${c.fromVideo ? " from the video long-form" : ""}`.toLowerCase().includes(needle)),
    );
    return [...list].sort((a, b) => (sort === "az" ? a.title.localeCompare(b.title) : b.added.localeCompare(a.added)));
  }, [cards, pillar, q, sort]);

  return (
    <section className="fr-all" aria-labelledby="fr-all-h">
      <h2 id="fr-all-h" className="fr-h2">Every free guide</h2>
      <div className="fr-tools">
        <div className="fr-chips" role="group" aria-label="Filter by topic">
          {[{ slug: "all", title: "Everything" }, ...chips].map((c) => (
            <button key={c.slug} type="button" className="fr-chip" aria-pressed={pillar === c.slug} onClick={() => setPillar(c.slug)}>
              {c.title}
            </button>
          ))}
        </div>
        <div className="fr-search">
          <input type="search" placeholder="Search guides" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search guides" />
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
            <option value="newest">Newest first</option>
            <option value="az">A to Z</option>
          </select>
        </div>
      </div>
      <p className="fr-count">{shown.length} {shown.length === 1 ? "guide" : "guides"}</p>
      <ul className="fr-cards">
        {shown.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="fr-card">
              <span className="fr-card-meta">
                <span>{c.pillarTitle}</span>
                {c.fromVideo ? <span className="fr-tag">From the video</span> : c.video && <span className="fr-tag">Has video</span>}
              </span>
              <span className="fr-card-t">{c.title}</span>
              <span className="fr-card-s">{c.summary}</span>
              <span className="fr-card-d">Added {c.addedLabel}</span>
            </Link>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="fr-empty">Nothing matches that. Try another word.</p>}
    </section>
  );
}
