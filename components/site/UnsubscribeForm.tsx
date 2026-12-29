"use client";

import { useEffect, useState } from "react";

export default function UnsubscribeForm() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "done">("idle");
  const [error, setError] = useState("");
  useEffect(() => {
    function readLink() {
      if (location.hash) { setState("idle"); setError(""); setToken(""); }
      const value = new URLSearchParams(location.hash.slice(1)).get("confirm");
      if (value) {
        history.replaceState(history.state, "", location.pathname);
        if (/^[a-f0-9]{64}$/.test(value)) setToken(value);
        else setError("That link is invalid. Request a new one below.");
      }
    }
    readLink();
    window.addEventListener("hashchange", readLink);
    return () => window.removeEventListener("hashchange", readLink);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    setError("");
    const res = await fetch("/api/unsubscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(token ? { token } : { email }),
    }).catch(() => null);
    if (res?.ok && (await res.json().catch(() => null))?.ok === true) {
      return setState(token ? "done" : "sent");
    }
    setState("idle");
    if (token && res?.status === 400) {
      setToken("");
      return setError("That link is invalid or expired. Request a new one below.");
    }
    setError("We couldn’t confirm your request. Try again or email us for help.");
  }

  if (state === "done") return <p className="am-ok" role="status">You’re unsubscribed. Guide updates and occasional notes have stopped. Your Sprint enquiries are unchanged.</p>;
  if (state === "sent") return <p className="am-ok" role="status">If this address is subscribed, check your inbox for a link to confirm. Your preferences stay the same until you confirm.</p>;

  return (
    <form className="am-form" onSubmit={submit}>
      <p>Stop guide updates and occasional notes from Rik and ArtificialMinded. This keeps your Sprint enquiries and replies intact.</p>
      {!token && <>
        <label className="am-label" htmlFor="unsubscribe-email">Email used to sign up</label>
        <input id="unsubscribe-email" className="am-input" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} />
      </>}
      {error && <div role="alert" className="am-err">{error}</div>}
      <div><button type="submit" className="am-btn" disabled={state === "busy" || (!token && !email)}>
        {state === "busy" ? "Working…" : token ? "Confirm unsubscribe" : "Email me a link"}
      </button></div>
    </form>
  );
}
