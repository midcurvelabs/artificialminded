import { CAN_STORE } from "@/lib/store";
import type { Metadata } from "next";
import SprintClient from "@/components/site/SprintClient";
import { SITE_URL } from "@/lib/free";

export const metadata: Metadata = {
  title: "1-Day Team AI Sprint (EUR 2,950) | ArtificialMinded",
  description:
    "In 1 day from scattered ChatGPT prompts to 2 live AI workflows built inside your team's own tools. Fixed EUR 2,950 excl. VAT, 100% delivery guarantee.",
  alternates: { canonical: `${SITE_URL}/sprint` },
  robots: { index: true, follow: true },
  openGraph: {
    title: "1-Day Team AI Sprint (EUR 2,950) | ArtificialMinded",
    description:
      "2 working AI workflows built live inside your team's own Claude, Notion, ClickUp, Slack or Google Workspace in 1 day.",
    url: `${SITE_URL}/sprint`,
    type: "website",
  },
};

export default async function SprintPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const initialLang = sp?.lang === "en" ? "en" : "nl";
  return <SprintClient canStore={CAN_STORE} initialLang={initialLang} />;
}
