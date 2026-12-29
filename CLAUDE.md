# ArtificialMinded: operating manual

Agency site at artificialminded.com: AI implementation for agencies and SMBs (AI agents and workflows built into a team's existing tools, a person approves before anything goes out, EU hosted, GDPR). Sold by Rik under the ArtificialMinded brand, invoiced by Midcurve Labs EOOD. Positioning changed on 15 Nov 2026; the 29 Oct "content systems for founders" homepage (a616e64) and a dark one-page draft (c2e9e9e) are in git history. The daily-news publication was removed on 29 Oct 2026.

Deploy: Vercel project `artificialminded` (team midcurvelabs), git-connected. A push to `main` deploys production. Never push without Rik's yes.

Older offer material (Owner Test, price card): rik-docs `02_projects/RikGPT/consulting/rikgpt-offer-headline-diagnostic-price-card.md`. Launch decisions: `02_projects/RikGPT/consulting/site-v1-review.md`.

## Stack

Next.js 15 App Router, React 19, TypeScript, plain CSS. Local dev: `npx next dev -p 3041` (rik-docs launch config `artificialminded`).

## Routes

| URL | What |
|---|---|
| `/` | The abstract 3D brain (`app/SynapseBrain.tsx`) with four small mono corner labels. Copy in `lib/home.ts`, page in `app/(home)/page.tsx` |
| `/test` | Unlinked since 15 Nov. The Owner Test (`lib/owner-test.ts`, `components/site/OwnerTest.tsx`) |
| `/result/<slug>` | Result pages, noindex |
| `/rikgpt` | Unlinked since 15 Nov. Case study; every number lives in `lib/proof.ts` with its vault file |
| `/privacy`, `/terms`, `/delete-my-data` | GDPR baseline pages |
| `/<keyword>` | Lead-magnet guides (`lib/magnets.ts`), noindex |
| `/free` | Free guides hub (RikGPT), **public and indexed** (Rik, 15 Dec 2026). Index of every guide with filter, search and optional email signup |
| `/free/<pillar>` | One complete guide per pillar, a section per short. Content in `content/free/` (format: `content/free/README.md`), loader `lib/free.ts`. Run `npm run free:check` after any content change |
| `/sitemap.xml`, `/robots.txt` | Home and the `/free` pages only |
| `/synapse` | Old 3D brain homepage, kept for later |
| `/api/lead`, `/api/delete-my-data[/confirm]`, `/api/t` | Lead capture with consent log, Art. 17 erasure, cookieless event relay to PostHog |

## Rules

- Every new RikGPT long-form guide uses the shared `guide-embeds.yml` workflow. Use one `lf` number per section and register the pack using `content/free/README.md`. Keep private uploads out of the public repo. The workflow adds the player only on a verified public match.

- Never invent a number. Add it to `lib/proof.ts` with its file and date first.
- No em dashes. No "viral", no "grow your account".
- Homepage stays abstract (Rik, 15 Nov): the brain plus small corner labels, nothing else. Positioning is a hint (two short lines bottom left), not a pitch. No sections, prices, numbers or news framing. New content means swapping a line, not adding a block.
- Single CTA: "Book a call", a 30-minute Cal.com event (`BOOKING_URL` in `lib/site.ts`, https://cal.com/rikos/30min). If it is ever set to null the link shows "[no link]".
- Consent box never pre-ticked; a wording change gets a new `CONSENT_VERSION` in `lib/consent.ts`.
- Secrets (Supabase, Resend, PostHog) go in Vercel env; Rik adds them. Only local development without Supabase uses `.data/`. Production requires storage. Mail failures are reported separately without logging personal data.
- Any LLM call goes through OpenRouter, never a direct Anthropic key.
- Free hub signups (`/api/lead` with `kind: "free"`) are capture only: no email is sent until Rik approves a welcome email. Their consent wording is `FREE_CONSENT_*` in `lib/consent.ts`.
