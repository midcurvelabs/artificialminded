"use client";

import { useState } from "react";
import { track } from "@/lib/track";

export default function CopyForClaude({ prompt, keyword }: { prompt: string; keyword: string }) {
  const [label, setLabel] = useState("Copy for Claude");
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setLabel("Copied. Paste it into Claude");
    } catch {
      setLabel("Copy failed. Select the prompt below");
    }
    track("free_copy_claude", keyword);
    setTimeout(() => setLabel("Copy for Claude"), 2400);
  }
  return (
    <div className="fr-claude">
      <button type="button" className="fr-btn" onClick={copy}>{label}</button>
      <p>Copies a prompt that makes Claude walk you through this guide, one step at a time.</p>
    </div>
  );
}
