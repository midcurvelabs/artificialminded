import type { Metadata } from "next";
import Link from "next/link";
import { CAN_STORE } from "@/lib/store";
import BookButton from "@/components/site/BookButton";
import DeleteForm from "@/components/site/DeleteForm";
import { CONTACT_EMAIL } from "@/lib/site";

// GDPR Art. 17. Two steps: request here, confirm from the email (api/delete-my-data/confirm). 30-day SLA.

export const metadata: Metadata = { title: "Delete my data", robots: { index: false, follow: true } };

const STATUS: Record<string, { ok: boolean; text: string }> = {
  done: { ok: true, text: "Any matching leads, test answers and consent records have been removed. The deletion request still contains your email address." },
  invalid: { ok: false, text: "That link is invalid, expired or already used." },
  error: { ok: false, text: `We could not confirm completion. Contact ${CONTACT_EMAIL} for help.` },
};

export default async function DeletePage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const s = STATUS[(await searchParams).status ?? ""];
  return (
    <div className="am-shell">
      <article className="am-legal">
        <h1>Delete my data</h1>
        {CAN_STORE && <p>Enter the email address you used. Follow the confirmation link to remove matching leads, answers and consent records. Your email address remains in the deletion request.</p>}
        {s && <div className={s.ok ? "am-ok" : "am-err"} role="status">{s.text}</div>}
        {CAN_STORE ? <DeleteForm /> : <p>The automatic deletion form is unavailable.</p>}
        <p>For help with deletion, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. More in <Link href="/privacy">Privacy</Link>.</p>
        {!CAN_STORE && <div><BookButton label="Book a call with Rik" /></div>}
      </article>
    </div>
  );
}
