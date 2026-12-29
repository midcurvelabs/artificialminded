import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import UnsubscribeForm from "@/components/site/UnsubscribeForm";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false, follow: true } };

export default function UnsubscribePage() {
  return (
    <div className="am-shell">
      <article className="am-legal">
        <h1>Unsubscribe</h1>
        <UnsubscribeForm />
        <p>Need help? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        <p><Link href="/privacy">Privacy</Link> · <Link href="/delete-my-data">Delete my data</Link></p>
      </article>
    </div>
  );
}
