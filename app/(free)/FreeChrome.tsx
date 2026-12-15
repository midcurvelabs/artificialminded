import Link from "next/link";
import { RIKGPT_IG } from "@/lib/site";
import { YOUTUBE_CHANNEL } from "@/lib/free";

export function FreeHeader() {
  return (
    <header className="fr-top">
      <Link href="/free" className="fr-mark">RikGPT <span>· free guides</span></Link>
      <nav aria-label="Elsewhere">
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener">YouTube</a>
        <a href={RIKGPT_IG} target="_blank" rel="noopener">Instagram</a>
      </nav>
    </header>
  );
}

export function FreeFooter() {
  return (
    <footer className="fr-foot">
      <span>
        Made by Rik · <Link href="/">ArtificialMinded</Link>
      </span>
      <span className="fr-foot-links">
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener">YouTube</a>
        <a href={RIKGPT_IG} target="_blank" rel="noopener">Instagram</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/delete-my-data">Delete my data</Link>
      </span>
    </footer>
  );
}
