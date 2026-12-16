import type { MetadataRoute } from "next";
import { getPillars, SITE_URL, FREE_BASE } from "@/lib/free";

// Only public, indexed pages. Magnet pages, results and client pages stay out (they are noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const pillars = getPillars();
  const newest = pillars.map((p) => p.checked).sort().at(-1);
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/sprint`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}${FREE_BASE}`, lastModified: newest, changeFrequency: "weekly", priority: 1 },
    ...pillars.map((p) => ({
      url: `${SITE_URL}${FREE_BASE}/${p.slug}`,
      lastModified: p.checked,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
