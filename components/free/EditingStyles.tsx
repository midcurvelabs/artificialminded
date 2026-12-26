"use client";

import { useState, useRef } from "react";
import { track } from "@/lib/track";
import styles from "./EditingStyles.module.css";

const repo = "https://github.com/midcurvelabs/claude-video-editing-skills";
const looks = [
  ["kallaway-style", "Kallaway"],
  ["statue-edit", "Statue"],
  ["paper-documentary", "Paper documentary"],
  ["terminal-build", "Terminal"],
  ["blueprint", "Blueprint"],
  ["comic-book", "Comic book"],
  ["riso-poster", "Risograph"],
  ["depth-world", "3D world"],
] as const;

export default function EditingStyles({keyword}: {keyword: string}) {
  const playing = useRef<HTMLVideoElement | null>(null);
  const [active, setActive] = useState("");
  const [copied, setCopied] = useState("");
  const [manual, setManual] = useState("");
  const [failed, setFailed] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const section = "lf39-editing-styles";
  async function preview(video: HTMLVideoElement, slug: string) {
    if (!video.paused) { video.pause(); return; }
    playing.current?.pause();
    playing.current = video;
    setFailed("");
    try {
      await video.play();
      track("free_video_play", keyword, {section, style: slug});
    } catch {
      if (playing.current === video) setFailed(slug);
    }
  }
  async function copy(slug: string) {
    const prompt = "/" + slug + " Edit clip.mp4 using transcript.json. Save the result as " + slug + ".mp4. Keep the original untouched.";
    setManual("");
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(slug);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(""), 2000);
      track("free_copy", keyword, { section, kind: "prompt", style: slug });
    } catch { setManual(prompt); }
  }
  return <div className={styles.guide}>
    <p>I gave Claude the same 19-second clip in three styles. Then I tried five more. Play a preview to pick a look for your own footage.</p>
    <div className={styles.actions}>
      <a className={styles.download} href={repo + "/archive/refs/heads/main.zip"}
        onClick={() => track("free_skill_download", keyword, {section})}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
        Download all 8 skills (ZIP)
      </a>
      <a href={repo}>View on GitHub</a>
    </div>
    <div className={styles.grid}>
      {looks.map(([slug, name], i) => <div key={slug}>
        <button type="button" className={styles.preview} aria-label={(active === slug ? "Pause " : "Play ") + name + " preview"}
          onClick={e => preview(e.currentTarget.querySelector("video")!, slug)}>
          <video preload="none" playsInline muted loop poster={"/free/lf39/" + slug + ".jpg"} src={"/free/lf39/" + slug + ".mp4"}
            onPlay={() => setActive(slug)} onPause={() => setActive(prev => prev === slug ? "" : prev)} aria-hidden="true" />
          <span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
            <path d={active === slug ? "M3 2h4v12H3zm6 0h4v12H9z" : "M3 1l12 7-12 7z"}/>
          </svg></span>
        </button>
        {failed === slug && <a href={"/free/lf39/" + slug + ".mp4"}>Open video</a>}
        <div className={styles.caption}><small>0{i+1}</small><a href={repo + "/blob/main/" + slug + "/SKILL.md"}>{name}</a></div>
        <button type="button" className={styles.copy} aria-label={"Copy prompt for " + name} onClick={() => copy(slug)}>
          <span aria-live="polite">{copied === slug ? "Copied!" : "Copy prompt"}</span>
        </button>
        {manual.startsWith("/" + slug + " ") && <textarea aria-label={name + " prompt"} readOnly rows={6} value={manual} onFocus={e => e.target.select()} />}
      </div>)}
    </div>
  </div>;
}
