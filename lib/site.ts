// Site-wide facts for the ArtificialMinded consultancy pages. One place to change them.
// Anything still waiting on Rik is listed in rik-docs 02_projects/RikGPT/consulting/site-v1-review.md.

export { WORDMARK } from "./magnets";

export const ENTITY = {
  name: "Midcurve Labs EOOD",
  vat: "BG208144378",
  // DECISION: registered postal address (GDPR Art. 13 needs it on /privacy).
  address: null as string | null,
};

// Rik, 29 Oct: one domain address for privacy, terms and replies. Rik sets up the mailbox or forwarding.
export const CONTACT_EMAIL = "hello@artificialminded.com";

// Rik, 15 Nov: the one CTA is a 30-minute call on Cal.com (account rikos, midcurvelabs@gmail.com).
export const BOOKING_URL: string | null = "https://cal.com/rikos/30min";
export const CALL_LABEL = "Book a 30-minute call";

// 1-Day Team AI Sprint (16 Dec 2026, Rik approved defaults D1 to D6).
// Swap NEXT_PUBLIC_SPRINT_CAL_URL once cal.com/rikos/ai-sprint is created; falls back to BOOKING_URL.
export const SPRINT_BOOKING_URL: string = process.env.NEXT_PUBLIC_SPRINT_CAL_URL || BOOKING_URL || "https://cal.com/rikos/30min";
export const SPRINT_PRICE_EUR = 2950;
export const SPRINT_ONSITE_EUR = 750;
export const SPRINT_RETAINER_EUR = 4000;
export const SPRINT_CAP_PER_MONTH = 4;

export const CLIENT_CAP = 2;

export const RIKGPT_IG = "https://www.instagram.com/rikgpt/";
