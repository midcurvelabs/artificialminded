// Transactional email through Resend's HTTP API.
// MAIL_FROM must be a sender on a domain verified in Resend.

import { CONTACT_EMAIL } from "./site";

export async function sendMail(to: string, subject: string, html: string, replyTo = CONTACT_EMAIL, headers?: Record<string, string>) {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) throw new Error("Mail unavailable");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(4000),
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "ArtificialMinded <hello@artificialminded.com>",
      reply_to: replyTo,
      to,
      subject,
      html,
      headers,
    }),
  });
  if (!res.ok || !(await res.json())?.id) throw new Error("Mail acceptance unconfirmed");
}
