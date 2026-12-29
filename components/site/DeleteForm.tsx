"use client";

import { useEffect, useState } from "react";

export default function DeleteForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState("");

  const [confirmation, setConfirmation] = useState("");
  useEffect(() => {
    function readLink() {
      const token = new URLSearchParams(window.location.hash.slice(1)).get("confirm");
      if (token && /^[a-f0-9]{64}$/.test(token)) {
        setConfirmation(token);
        window.history.replaceState(window.history.state, "", window.location.pathname);
      }
    }
    readLink();
    window.addEventListener("hashchange", readLink);
    return () => window.removeEventListener("hashchange", readLink);
  }, []);

  if (confirmation) {
    return (
      <form className="am-form" method="post" action="/api/delete-my-data/confirm">
        <p>Remove all matching enquiries, test answers and consent records? This cannot be undone. Your address stays in the deletion request. Emails already sent are unaffected.</p>
        <input type="hidden" name="token" value={confirmation} />
        <div><button type="submit" className="am-btn">Confirm deletion</button></div>
      </form>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    setError("");
    const res = await fetch("/api/delete-my-data", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    const j = await res?.json().catch(() => null);
    if (!res?.ok || j?.ok !== true || j.mailAccepted !== true) {
      setState("idle");
      return setError(j?.error || "Something went wrong. Please try again.");
    }
    setState("sent");
  }

  if (state === "sent") {
    return <div className="am-ok" role="status">Check your inbox. If we hold data for that address, the email has a link to confirm the deletion. The link works for 24 hours.</div>;
  }
  return (
    <form className="am-form" onSubmit={submit}>
      <p>Enter the email address you used. Follow the link we send to confirm removal of matching enquiries, answers and consent records. Your address stays in the deletion request.</p>
      <label className="am-label" htmlFor="del-email">Email address to delete</label>
      <input id="del-email" className="am-input" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      {error && <div className="am-err" role="alert">{error}</div>}
      <div><button className="am-btn" type="submit" disabled={state === "busy" || !email}>{state === "busy" ? "Sending" : "Send the confirmation link"}</button></div>
    </form>
  );
}
