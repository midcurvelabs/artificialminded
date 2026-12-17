// Lead-magnet registry. One entry per "comment KEYWORD" magnet.
// URL is artificialminded.com/<keyword>. To add one: a component in
// components/magnets/, a line here. Status lives in the vault registry and Notion bank.

export type MagnetMeta = {
  keyword: string; // lowercase, becomes the URL
  title: string;
  kicker: string;
  description: string;
};

// Paths the site already owns. A magnet keyword may never use these.
export const RESERVED = ["api", "synapse", "test", "result", "rikgpt", "privacy", "terms", "delete-my-data", "free", "sprint"];

export const MAGNETS: MagnetMeta[] = [
  {
    keyword: "system",
    title: "The Claude Edit System",
    kicker: "RikGPT shorts pipeline",
    description:
      "Grok writes. Rik films. Claude edits. The real pipeline behind the RikGPT shorts, in eight steps you can copy.",
  },
  {
    keyword: "brief",
    title: "One prompt is a lie. Here's the brief and the critic.",
    kicker: "From the video The One-Prompt Lie",
    description:
      "The 10-section brief template and the critic rules behind every RikGPT motion graphic, with starter prompts, the receipt and the costs.",
  },
];

for (const m of MAGNETS) {
  if (RESERVED.includes(m.keyword) || /^lf\d+$/.test(m.keyword)) { // /lfNN are YouTube short links (next.config.mjs)
    throw new Error(`Magnet keyword "${m.keyword}" collides with a reserved route`);
  }
}

export function getMagnet(keyword: string): MagnetMeta | undefined {
  return MAGNETS.find((m) => m.keyword === keyword);
}

// Single place to change the wordmark (brand kit says two words, the 25 Oct lock says one).
export const WORDMARK = "ARTIFICIALMINDED";
