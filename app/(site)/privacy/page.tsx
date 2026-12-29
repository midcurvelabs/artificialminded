import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, ENTITY } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  const contact = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <div className="am-shell">
      <article className="am-legal">
        <div className="am-label">Last updated 29 December 2026</div>
        <h1>Privacy</h1>
        <p>{ENTITY.name}, trading as ArtificialMinded in Bulgaria (VAT {ENTITY.vat}), is responsible for your data. Contact us at {contact}.</p>
        <p>You can read every guide and see your Owner Test result without giving us your email.</p>
        <p><Link href="/unsubscribe">Unsubscribe from updates</Link> · <Link href="/delete-my-data">Delete my data</Link></p>

        <h2>What happens when you use the site</h2>
        <ul>
          <li><b>Sprint enquiries.</b> With your permission, we use your name, email, agency, team size, preferred format, language and any notes to reply and discuss your request. A Sprint enquiry never signs you up for updates.</li>
          <li><b>Free guides.</b> If you sign up, we keep your email and which guide you signed up from to send new guides from Rik and occasional ArtificialMinded notes.</li>
          <li><b>Owner Test.</b> If you ask for email, we save your answers, result and address to send the result and occasional notes. You can skip email and see your result immediately.</li>
          <li><b>Consent.</b> We record the wording you accepted, its version, date, time, source page, IP address and browser information to document your choice.</li>
        </ul>
        <p>We rely on your consent for these forms and emails. You can withdraw it at any time without affecting earlier processing. We use our legitimate interest in running a reliable site to handle technical logs and prevent abuse. We keep records needed to meet legal obligations, including consent and rights requests.</p>

        <h2>Who handles your information</h2>
        <p>Vercel hosts the site and processes form submissions. We store enquiries, signups and privacy requests in our own PostgreSQL database on a Hetzner server in Helsinki, Finland.</p>
        <p>Resend delivers results, privacy links and internal enquiry alerts. Cloudflare routes incoming mail and Google hosts our inbox. If you book, Cal.com processes your booking details. Playing an embedded guide video connects your browser to YouTube.</p>
        <p>Some providers may process information outside the European Economic Area, including in the US. Contact us for details about international transfers, applicable safeguards and how to obtain a copy.</p>

        <h2>Stopping email and removing records</h2>
        <p><Link href="/unsubscribe">Unsubscribe</Link> to stop all guide updates and occasional notes for your address. Confirming takes effect immediately. We can still reply to enquiries and send results or privacy links you request.</p>
        <p>We keep signup records while you subscribe. After you unsubscribe we keep your consent and withdrawal history to document your choice. Any Owner Test answers and results you submitted also stay on file until you request deletion. We keep enquiries and correspondence while handling your request and for any related follow-up or dispute.</p>
        <p><Link href="/delete-my-data">Request deletion</Link> to remove matching enquiries, test answers, signup records and consent history from the active database. The link expires after 24 hours. Your address remains in the request record so we can document how it was handled. This does not recall email or cancel bookings. Contact us to review those records separately.</p>
        <p>Encrypted database backups rotate through 14 daily slots. Older copies can remain on an offline device until it reconnects and the slots are replaced. We keep invoices for the period required by accounting law.</p>

        <h2>Your browser</h2>
        <p>We use session storage for a visit ID and campaign details. Some guides remember checklist progress in local storage until you clear it. Your browser sends page and interaction events to our site. The analytics relay currently discards them. Hosting providers may keep technical logs.</p>

        <h2>Your rights</h2>
        <p>Email {contact} to ask for access, correction, erasure, restriction or a portable copy of your data, to object to processing or to withdraw consent. You can complain to your local data protection authority or Bulgaria’s Commission for Personal Data Protection.</p>
        <p>This site is intended for people aged 16 and over. If a child has sent us information, please contact us.</p>
      </article>
    </div>
  );
}
