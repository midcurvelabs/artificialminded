"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

// Adds a Copy button to every prompt and code box rendered from markdown, and a
// "Show full prompt" toggle to long prompts. Runs once per page; the HTML stays server-rendered.
export default function CopyEnhancer({ keyword }: { keyword: string }) {
  useEffect(() => {
    const boxes = Array.from(document.querySelectorAll<HTMLElement>(".fr-box[data-copy]"));
    const cleanups: (() => void)[] = [];
    for (const box of boxes) {
      if (box.dataset.ready) continue;
      box.dataset.ready = "1";
      const head = box.querySelector(".fr-box-head");
      const code = box.querySelector("code");
      if (!head || !code) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fr-copy";
      btn.textContent = "Copy";
      const onCopy = async () => {
        try {
          await navigator.clipboard.writeText(code.textContent || "");
          btn.textContent = "Copied";
        } catch {
          btn.textContent = "Select and copy";
        }
        const section = box.closest("section[id]")?.id || "";
        track("free_copy", keyword, { section, kind: box.classList.contains("fr-prompt") ? "prompt" : "code" });
        setTimeout(() => (btn.textContent = "Copy"), 1600);
      };
      btn.addEventListener("click", onCopy);
      head.appendChild(btn);
      cleanups.push(() => btn.removeEventListener("click", onCopy));

      if (box.classList.contains("fr-long")) {
        const more = document.createElement("button");
        more.type = "button";
        more.className = "fr-more";
        more.textContent = "Show full prompt";
        more.setAttribute("aria-expanded", "false");
        const onMore = () => {
          const open = box.classList.toggle("fr-open");
          more.textContent = open ? "Show less" : "Show full prompt";
          more.setAttribute("aria-expanded", String(open));
        };
        more.addEventListener("click", onMore);
        box.appendChild(more);
        cleanups.push(() => more.removeEventListener("click", onMore));
      }
    }
    return () => cleanups.forEach((c) => c());
  }, [keyword]);
  return null;
}
