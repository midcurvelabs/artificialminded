"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export default function FreeTracker({ keyword }: { keyword: string }) {
  useEffect(() => {
    track("free_view", keyword, { hash: window.location.hash.slice(1, 80) });
  }, [keyword]);
  return null;
}
