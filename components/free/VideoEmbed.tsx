"use client";

import { useState } from "react";
import { track } from "@/lib/track";

// Loads YouTube only on click (youtube-nocookie.com), so nothing is set before the visitor asks for it.
export default function VideoEmbed({ id, title, keyword }: { id: string; title: string; keyword: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <div className="fr-video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button
      type="button"
      className="fr-video fr-video-off"
      onClick={() => {
        setOn(true);
        track("free_video_play", keyword, { video: id });
      }}
      style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}
      aria-label={`Play the video: ${title}`}
    >
      <span className="fr-play">▶ Watch: {title}</span>
    </button>
  );
}
