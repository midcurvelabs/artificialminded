"use client";

import { useState } from "react";
import { ConsentCheckbox } from "@/components/site/ConsentCheckbox";
import { FREE_CONSENT_TEXT, FREE_CONSENT_VERSION } from "@/lib/consent";
import { track } from "@/lib/track";

// Optional signup. Never a gate: every guide is fully readable without it.
export default function EmailBox({ source, keyword, compact = false }: { source: string; keyword: string; compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!consent) return setError("Please tick the box so I'm allowed to email you.");
    setState("busy");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, consent: true, kind: "free", source, sourceUrl: window.location.href.slice(0, 300) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok !== true) throw new Error(data?.error || "Could not save. Try again.");
      setState("done");
      track("free_email_submit", keyword, { source });
    } catch (err: any) {
      setState("idle");
      setError(err?.message || "Could not save. Try again.");
    }
  }

  if (state === "done") {
    return (
      <div className={`fr-email${compact ? " fr-email-compact" : ""}`}>
        <h2 className="fr-email-h">Signup saved.</h2>
        <p>You can keep reading all the guides here. <a href="/unsubscribe">Unsubscribe</a></p>
      </div>
    );
  }

  return (
    <form className={`fr-email${compact ? " fr-email-compact" : ""}`} onSubmit={submit}>
      {!compact && <h2 className="fr-email-h">Get new guides by email</h2>}
      {!compact && <p>Get new guides and occasional notes. <a href="/unsubscribe">Unsubscribe anytime.</a></p>}
      <div className="fr-email-row">
        <input
          type="email"
          required
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
          autoComplete="email"
        />
        <button type="submit" className="fr-btn" disabled={state === "busy"}>
          {state === "busy" ? "Saving" : "Send me new guides"}
        </button>
      </div>
      <ConsentCheckbox checked={consent} onChange={setConsent} text={FREE_CONSENT_TEXT} version={FREE_CONSENT_VERSION} />
      {error && <p className="fr-error" role="alert">{error}</p>}
    </form>
  );
}
