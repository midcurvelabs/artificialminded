"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AGENCY_REPORTING, CRITIC, NOTES } from "@/lib/proof";
import {
  CONTACT_EMAIL,
  ENTITY,
  SPRINT_BOOKING_URL,
  SPRINT_CAP_PER_MONTH,
  SPRINT_ONSITE_EUR,
  SPRINT_PRICE_EUR,
  SPRINT_RETAINER_EUR,
} from "@/lib/site";
import { SPRINT_CONSENT_TEXT_EN, SPRINT_CONSENT_TEXT_NL } from "@/lib/consent";
import { track } from "@/lib/track";

type Lang = "nl" | "en";

const COPY = {
  nl: {
    eyebrow: "ARTIFICIALMINDED · 1-DAY TEAM AI SPRINT",
    h1: "In 1 dag van losse ChatGPT-tabs naar 2 werkende AI-workflows in jullie eigen tools.",
    lede: "Geen theoretische cursus die na een week stof verzamelt. We mappen jullie grootste tijdvreters in de voormiddag en bouwen in de namiddag samen 2 echte workflows live in jullie eigen Claude, Notion, ClickUp, Slack of Google Workspace.",
    ctaPrimary: "Plan een Fit Check (30 min)",
    ctaSecondary: "Direct datum aanvragen",
    ctaNote: `Vaste prijs EUR ${SPRINT_PRICE_EUR.toLocaleString("nl-BE")} excl. btw · Max ${SPRINT_CAP_PER_MONTH} sprints per maand`,
    proofLabel: "BEWEZEN RESULTATEN (GEEN DEMO-SLIDES)",
    p1Stat: `${AGENCY_REPORTING.beforeMin} -> ${AGENCY_REPORTING.afterMin} min`,
    p1Desc: "Maandrapportage per klant bij een Antwerpse TikTok-agency (12-13 FTE, Claude naar Canva workflow).",
    p2Stat: `${NOTES.before.value} -> ${NOTES.after.value}`,
    p2Desc: "Correcties per video na het vastleggen van vaste stijlregels en automatische gates in onze eigen content-pipeline.",
    p3Stat: `${CRITIC.passes} passes`,
    p3Desc: "Geautomatiseerde kwaliteitschecks die fouten tegenhouden voordat een mens iets moet nakijken.",
    p4Stat: "100% eigen stack",
    p4Desc: "Alles draait in jullie eigen accounts (EU-hosted waar mogelijk) met menselijke goedkeuring voor alles naar buiten gaat.",
    agendaEyebrow: "HET PROGRAMMA",
    agendaTitle: "1 volle dag (09:30 tot 17:00) of 2 x 3,5 uur remote.",
    agendaSub: "Voor agencies en contentteams van 5 tot 20 personen. Vooraf vult elk teamlid een 4-minuten intake in zodat we om 09:30 meteen op echt werk starten.",
    agenda: [
      {
        time: "T-48u vooraf",
        title: "4-minuten team-intake & voorbereiding",
        body: "Elk teamlid beantwoordt 6 korte vragen over hun tools en grootste repetitieve tijdvreters. Ik rangschik vooraf de top 5 kansen en test de basis-prompts.",
      },
      {
        time: "09:30 - 11:00",
        title: "Live Bottleneck Audit",
        body: "We leggen de 3 grootste marge-vreters bloot en kiezen samen de 2 concrete workflows die we vandaag live bouwen (bv. klantrapportage, briefings, drafts in klantstem, research of onboarding).",
      },
      {
        time: "11:00 - 12:30",
        title: "Agency AI Fundament",
        body: "Waarom 90% van losse AI-trainingen sterft: het is geen AI-probleem, maar een geheugen- en procesprobleem. We bouwen jullie gedeelde klantcontext, brand-voice regels en veilige datagrenzen.",
      },
      {
        time: "13:30 - 15:30",
        title: "Live Build met het team",
        body: "Geen slides. We bouwen Workflow #1 en Workflow #2 rechtstreeks in jullie eigen Claude Projects, Notion, ClickUp, Slack of Drive terwijl het team meeklikt op echte klantdossiers.",
      },
      {
        time: "15:30 - 16:30",
        title: "Stresstest & intern eigenaarschap",
        body: "Iedereen draait beide workflows zelf op echt werk. We benoemen 1 interne AI-eigenaar en leveren een 1-pagina handleiding per workflow op zodat het blijft draaien zonder mij.",
      },
      {
        time: "16:30 - 17:00",
        title: "Founder Debrief & Roadmap",
        body: "Korte 1-op-1 met de oprichter(s): de 2 live workflows, geschatte tijdswinst per maand, plus de volgende 6 hoogste-ROI workflows op volgorde van impact.",
      },
    ],
    guaranteeLabel: "100% RESULTAATGARANTIE",
    guaranteeTitle: "Geen 2 werkende workflows live om 17:00? Dan betaal je niets.",
    guaranteeBody: "Als jullie team om 17:00 niet effectief met 2 gebouwde, werkende AI-workflows op jullie eigen tools naar buiten stapt, stort ik het volledige bedrag terug. Geen kleine lettertjes.",
    priceEyebrow: "EEN VASTE PRIJS, GEEN LANG CONTRACT",
    priceLabel: "1-Day Team AI Sprint",
    priceSub: "excl. btw · 100% vooraf voor datumgarantie · EU btw-verlegging art. 196 voor BE/NL bedrijven",
    priceBullets: [
      "1 volle dag (09:30 - 17:00) of 2 halve dagen (2 x 3,5u) remote",
      "Voor teams van 5 tot 20 personen",
      "4-minuten team-intake + vooraf geteste opzet inbegrepen",
      "2 live gebouwde AI-workflows in jullie eigen accounts",
      "1-pagina SOP's + opname + roadmap van de volgende 6 kansen",
      `Optioneel on-site in Belgie of Nederland: +EUR ${SPRINT_ONSITE_EUR} (reiskosten inbegrepen)`,
    ],
    afterTitle: "En na de Sprint?",
    afterBody: `Geen verplicht vervolg. Jullie bezitten alles wat we bouwen. Wil je daarna dat ik 1 dag per week mee aan boord blijf om elke maand nieuwe workflows live te zetten? Dan kan je instappen als Embedded AI Partner (EUR ${SPRINT_RETAINER_EUR.toLocaleString("nl-BE")}/maand, 4 dagen/maand, maandelijks opzegbaar met 14 dagen).`,
    formEyebrow: "DIRECT AANVRAGEN",
    formTitle: "Liever meteen een datum vastleggen?",
    formSub: "Laat je gegevens achter en ik stuur je binnen 1 werkdag 2 concrete datums in januari plus de 1-pagina bevestiging. Of boek een Fit Check van 30 minuten.",
    fName: "Jouw naam",
    fEmail: "Werk e-mail",
    fAgency: "Agency / bedrijf",
    fSize: "Teamgrootte",
    fFormat: "Voorkeur formaat",
    fFormats: [
      { value: "full-day-remote", label: "1 volle dag remote (EUR 2.950)" },
      { value: "two-halves-remote", label: "2 halve dagen remote, 2 x 3,5u (EUR 2.950)" },
      { value: "full-day-onsite", label: "1 volle dag on-site BE/NL (EUR 3.700)" },
    ],
    fBottleneck: "Welke 1 of 2 taken kosten jullie team nu elke week de meeste uren?",
    fBottleneckPh: "Bv. maandrapportages, klant-briefings, content drafts in klantstem, onboarding...",
    fConsent: SPRINT_CONSENT_TEXT_NL,
    fSubmit: "Aanvraag versturen",
    fSending: "Versturen...",
    fOk: "Ontvangen. Ik kom binnen 1 werkdag terug met 2 concrete datums.",
    unavailable: "Je kan nu geen datum aanvragen via het formulier. Plan een gesprek om je Sprint te bespreken.",
    savedOnly: "Je aanvraag is opgeslagen, maar het is niet zeker dat Rik een melding kreeg. Je hoeft het formulier niet opnieuw in te vullen.",
    faqEyebrow: "VEELGESTELDE VRAGEN",
    faqs: [
      {
        q: "Welke tools moeten we al hebben?",
        a: "We bouwen in wat jullie al gebruiken: Claude (Pro of Team), Notion, ClickUp, Slack, Google Workspace, Canva, Typefully of Make/n8n. Je hoeft geen nieuwe dure software te kopen.",
      },
      {
        q: "Hoe zit het met GDPR en klantdata?",
        a: "Alles draait binnen jullie eigen bedrijfsaccounts (met training-opt-out aan en EU-hosting waar beschikbaar). In de voormiddag leggen we expliciete regels vast over welke klantdata nooit naar externe modellen mag.",
      },
      {
        q: "Hoe werkt de facturatie vanuit Belgie of Nederland?",
        a: `De factuur komt van ${ENTITY.name} (Bulgarije, EU btw-nummer ${ENTITY.vat}) met 0% btw-verlegging volgens artikel 196 van de EU btw-richtlijn. Volledig aftrekbaar als zakelijke opleidings- en implementatiekost.`,
      },
      {
        q: "Is 1 dag echt genoeg om iets werkends te bouwen?",
        a: "Ja, precies omdat we niet bij nul beginnen op de dag zelf. Dankzij de 4-minuten team-intake 48 uur vooraf ken ik jullie stack en knelpunten al voor we starten, en focussen we op 2 concrete workflows in plaats van 20 vage ideeën.",
      },
    ],
  },
  en: {
    eyebrow: "ARTIFICIALMINDED · 1-DAY TEAM AI SPRINT",
    h1: "Go from scattered ChatGPT tabs to 2 live AI workflows in your team's own tools in 1 day.",
    lede: "Not a theory workshop that collects dust by Monday. We audit your biggest weekly time sinks in the morning and build 2 real workflows live inside your own Claude, Notion, ClickUp, Slack or Google Workspace in the afternoon.",
    ctaPrimary: "Book a 30-minute Fit Check",
    ctaSecondary: "Request a date directly",
    ctaNote: `Fixed EUR ${SPRINT_PRICE_EUR.toLocaleString("en-US")} excl. VAT · Max ${SPRINT_CAP_PER_MONTH} sprints per month`,
    proofLabel: "VERIFIED PROOF (NO SLIDEWARE)",
    p1Stat: `${AGENCY_REPORTING.beforeMin} -> ${AGENCY_REPORTING.afterMin} min`,
    p1Desc: "Monthly client reporting cut per client at an Antwerp TikTok agency (12-13 staff, Claude to Canva workflow).",
    p2Stat: `${NOTES.before.value} -> ${NOTES.after.value}`,
    p2Desc: "Review notes per video after locking style rules and automated quality gates into our own production pipeline.",
    p3Stat: `${CRITIC.passes} passes`,
    p3Desc: "Automated critic checks catching errors before a human ever opens a review screen.",
    p4Stat: "100% your stack",
    p4Desc: "Everything runs inside your own company accounts with human approval before anything goes out.",
    agendaEyebrow: "THE 1-DAY RUNBOOK",
    agendaTitle: "1 full day (09:30 to 17:00 CET) or 2 x 3.5h remote.",
    agendaSub: "Built for agencies and content-led teams of 5 to 20 people. Every team member fills a 4-minute intake 48h beforehand so we start on real client work at 09:30.",
    agenda: [
      {
        time: "T-48h before",
        title: "4-minute team intake & pre-build prep",
        body: "Each team member answers 6 short questions on their daily tools and biggest repetitive drains. I rank the top 5 opportunities and pre-test starter prompts before we meet.",
      },
      {
        time: "09:30 - 11:00",
        title: "Live Bottleneck Audit",
        body: "We map the 3 workflows eating the most agency margin and lock the exact 2 workflows we will ship live today (client reporting, briefs, voice-matched drafts, research or onboarding).",
      },
      {
        time: "11:00 - 12:30",
        title: "Agency AI Foundation",
        body: "Why 90% of AI trainings die in two weeks: it is never an AI problem, it is a memory and process problem. We set up shared client context, voice rules and clear data boundaries.",
      },
      {
        time: "13:30 - 15:30",
        title: "Live Build With Your Team",
        body: "Zero slides. We build Workflow #1 and Workflow #2 directly inside your real Claude Projects, Notion, ClickUp, Slack or Drive while your team clicks along on real client work.",
      },
      {
        time: "15:30 - 16:30",
        title: "Stress Test & Internal Ownership",
        body: "Everyone runs both workflows on real tasks. We name 1 internal AI Owner and hand over 1-page SOPs so the system keeps running without me.",
      },
      {
        time: "16:30 - 17:00",
        title: "Founder Debrief & Roadmap",
        body: "Private 30-minute wrap with the founder(s): the 2 live workflows, estimated monthly hours saved, plus the next 6 highest-ROI workflows ranked by impact.",
      },
    ],
    guaranteeLabel: "100% DELIVERY GUARANTEE",
    guaranteeTitle: "No 2 working workflows live on your tools by 17:00? Full refund.",
    guaranteeBody: "If your team does not walk away at 17:00 with 2 working AI workflows running inside your own accounts, you pay nothing. Zero fine print.",
    priceEyebrow: "ONE FIXED PRICE, ZERO LOCK-IN",
    priceLabel: "1-Day Team AI Sprint",
    priceSub: "excl. VAT · 100% upfront to lock date · EU Reverse Charge Art. 196 for EU B2B",
    priceBullets: [
      "1 full day (09:30 - 17:00) or 2 half-days (2 x 3.5h) remote",
      "For teams of 5 to 20 people",
      "4-minute team intake + pre-tested prompts included",
      "2 live AI workflows built inside your own accounts",
      "1-page SOPs + recording + ranked roadmap of next 6 workflows",
      `Optional on-site in Belgium or Netherlands: +EUR ${SPRINT_ONSITE_EUR} (travel included)`,
    ],
    afterTitle: "What happens after Day 1?",
    afterBody: `No mandatory retainer. You own everything we build. If you want me to stay embedded 1 day a week to ship new workflows every month until your team runs everything solo, you can add the Embedded AI Partner option (EUR ${SPRINT_RETAINER_EUR.toLocaleString("en-US")}/mo, 4 days/mo, 14 days' notice).`,
    formEyebrow: "DIRECT DATE REQUEST",
    formTitle: "Prefer to lock a date directly?",
    formSub: "Leave your details and I will reply within 1 business day with 2 concrete dates plus the 1-page order confirmation. Or book a 30-minute Fit Check above.",
    fName: "Your name",
    fEmail: "Work email",
    fAgency: "Agency / company",
    fSize: "Team size",
    fFormat: "Preferred format",
    fFormats: [
      { value: "full-day-remote", label: "1 full day remote (EUR 2,950)" },
      { value: "two-halves-remote", label: "2 half-days remote, 2 x 3.5h (EUR 2,950)" },
      { value: "full-day-onsite", label: "1 full day on-site BE/NL (EUR 3,700)" },
    ],
    fBottleneck: "Which 1 or 2 repetitive tasks cost your team the most hours each week?",
    fBottleneckPh: "E.g. monthly client reports, briefs, voice-matched content drafts, onboarding...",
    fConsent: SPRINT_CONSENT_TEXT_EN,
    fSubmit: "Send date request",
    fSending: "Sending...",
    fOk: "Received. I will reply within 1 business day with 2 concrete dates.",
    unavailable: "The date request form is unavailable. Book a call to discuss your Sprint.",
    savedOnly: "Your request is saved. We couldn't confirm that Rik was notified. No need to submit again.",
    faqEyebrow: "COMMON QUESTIONS",
    faqs: [
      {
        q: "What tools do we need beforehand?",
        a: "We build inside the tools your team already uses: Claude (Pro or Team), Notion, ClickUp, Slack, Google Workspace, Canva, Typefully or Make/n8n. No new enterprise software required.",
      },
      {
        q: "How do you handle GDPR and client confidentiality?",
        a: "Everything runs inside your own company accounts (training opt-out on, EU hosting where available). In the morning session we set explicit boundaries on what client data never leaves your workspace.",
      },
      {
        q: "How does invoicing work?",
        a: `Invoiced by ${ENTITY.name} (Bulgaria, EU VAT ${ENTITY.vat}) with 0% EU Reverse Charge under Article 196 for EU VAT-registered businesses.`,
      },
      {
        q: "Is 1 day really enough to ship working workflows?",
        a: "Yes, because we do not start from zero on Sprint Day. The 4-minute team intake 48 hours ahead gives me your stack and real bottlenecks upfront, so we focus on shipping 2 workflows rather than talking through 20 slides.",
      },
    ],
  },
} as const;

export default function SprintClient({ initialLang = "nl", canStore }: { initialLang?: Lang; canStore: boolean }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agency, setAgency] = useState("");
  const [teamSize, setTeamSize] = useState("5-15");
  const [format, setFormat] = useState("full-day-remote");
  const [bottleneck, setBottleneck] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [saved, setSaved] = useState<"notified" | "stored" | null>(null);

  useEffect(() => {
    track("sprint_view", "sprint", { lang });
  }, [lang]);

  const c = COPY[lang];
  const booking = <a className="am-btn" href={SPRINT_BOOKING_URL} target="_blank" rel="noopener">{c.ctaPrimary}</a>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!consent) {
      setErr(lang === "nl" ? "Vink eerst het toestemmingsvakje aan." : "Please tick the consent box first.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "sprint",
          lang,
          name,
          email,
          agency,
          teamSize,
          format,
          bottleneck,
          consent: true,
          sourceUrl: typeof window !== "undefined" ? window.location.href : null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok !== true) {
        setErr(data?.error || (lang === "nl" ? "Er ging iets mis." : "Something went wrong."));
      } else {
        setSaved(data.mailAccepted === true ? "notified" : "stored");
        track("sprint_request_sent", "sprint", { lang, format });
      }
    } catch {
      setErr(lang === "nl" ? "Netwerkfout. Probeer opnieuw." : "Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="am-shell am-hero">
        <div className="am-sprint-top">
          <span className="am-label">{c.eyebrow}</span>
          <div className="am-lang" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "nl"} onClick={() => setLang("nl")}>NL</button>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          </div>
        </div>
        <h1 className="am-h1" style={{ fontSize: "clamp(36px, 6.2vw, 72px)" }}>{c.h1}</h1>
        <p className="am-lede">{c.lede}</p>
        <div className="am-cta-row">
          <a
            href={SPRINT_BOOKING_URL}
            target="_blank"
            rel="noopener"
            className="am-btn"
            onClick={() => track("sprint_cal_click", "sprint", { lang, loc: "hero" })}
          >
            {c.ctaPrimary}
          </a>
          {canStore && <a href="#request" className="am-btn ghost">{c.ctaSecondary}</a>}
          <span className="am-cta-note">{c.ctaNote}</span>
        </div>
      </section>

      <section className="am-shell">
        <div className="am-section-head">
          <span className="am-label">{c.proofLabel}</span>
        </div>
        <div className="am-proof">
          <div>
            <span className="am-stat">{c.p1Stat}</span>
            <p className="am-body">{c.p1Desc}</p>
            <span className="am-src">{AGENCY_REPORTING.source} ({AGENCY_REPORTING.asOf})</span>
          </div>
          <div>
            <span className="am-stat">{c.p2Stat}</span>
            <p className="am-body">{c.p2Desc}</p>
            <span className="am-src">{NOTES.after.source} ({NOTES.after.asOf})</span>
          </div>
          <div>
            <span className="am-stat">{c.p3Stat}</span>
            <p className="am-body">{c.p3Desc}</p>
            <span className="am-src">{CRITIC.source}</span>
          </div>
          <div>
            <span className="am-stat">{c.p4Stat}</span>
            <p className="am-body">{c.p4Desc}</p>
            <span className="am-src">{ENTITY.name} · {ENTITY.vat}</span>
          </div>
        </div>
      </section>

      <section className="am-shell">
        <div className="am-section-head">
          <span className="am-label">{c.agendaEyebrow}</span>
          <h2 className="am-h2">{c.agendaTitle}</h2>
          <p className="am-body">{c.agendaSub}</p>
        </div>
        <div className="am-agenda">
          {c.agenda.map((step) => (
            <div className="am-agenda-row" key={step.time}>
              <div className="am-agenda-time">{step.time}</div>
              <div className="am-agenda-body">
                <h3 className="am-h3">{step.title}</h3>
                <p className="am-body">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="am-shell">
        <div className="am-guarantee">
          <span className="am-label">{c.guaranteeLabel}</span>
          <h2 className="am-h2" style={{ color: "#ffffff" }}>{c.guaranteeTitle}</h2>
          <p>{c.guaranteeBody}</p>
        </div>
      </section>

      <section className="am-shell">
        <div className="am-section-head">
          <span className="am-label">{c.priceEyebrow}</span>
        </div>
        <div className="am-price-box">
          <div>
            <span className="am-label">{c.priceLabel}</span>
            <div className="am-price-big">EUR {SPRINT_PRICE_EUR.toLocaleString(lang === "nl" ? "nl-BE" : "en-US")}</div>
            <p className="am-cta-note">{c.priceSub}</p>
            <ul className="am-checklist">
              {c.priceBullets.map((b) => (
                <li key={b}><span>{b}</span></li>
              ))}
            </ul>
            <div style={{ marginTop: "8px" }}>
              <a
                href={SPRINT_BOOKING_URL}
                target="_blank"
                rel="noopener"
                className="am-btn"
                onClick={() => track("sprint_cal_click", "sprint", { lang, loc: "price" })}
              >
                {c.ctaPrimary}
              </a>
            </div>
          </div>
          <div>
            <h3 className="am-h3">{c.afterTitle}</h3>
            <p className="am-body">{c.afterBody}</p>
            <p className="am-cta-note">
              Questions? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="am-shell" id="request">
        {!canStore || saved ? (
          <div className="am-stack am-narrow" role="status">
            <p className={saved ? "am-ok" : "am-body"}>
              {!canStore ? c.unavailable : saved === "stored" ? c.savedOnly : c.fOk}
            </p>
            <div>{booking}</div>
          </div>
        ) : (
          <>
            <div className="am-section-head">
              <span className="am-label">{c.formEyebrow}</span>
              <h2 className="am-h2">{c.formTitle}</h2>
              <p className="am-body">{c.formSub}</p>
            </div>
            <form className="am-form am-narrow" onSubmit={submit}>
              <div className="am-field-grid">
                <div className="am-field">
                  <label htmlFor="sp-name">{c.fName}</label>
                  <input id="sp-name" className="am-input" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="am-field">
                  <label htmlFor="sp-email">{c.fEmail}</label>
                  <input id="sp-email" type="email" className="am-input" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div className="am-field-grid">
                <div className="am-field">
                  <label htmlFor="sp-agency">{c.fAgency}</label>
                  <input id="sp-agency" className="am-input" required value={agency} onChange={(e) => setAgency(e.target.value)} />
                </div>
                <div className="am-field">
                  <label htmlFor="sp-size">{c.fSize}</label>
                  <select id="sp-size" className="am-select" value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
                    <option value="2-5">2 - 5</option>
                    <option value="5-15">5 - 15</option>
                    <option value="15-30">15 - 30</option>
                    <option value="30+">30+</option>
                  </select>
                </div>
              </div>
              <div className="am-field">
                <label htmlFor="sp-format">{c.fFormat}</label>
                <select id="sp-format" className="am-select" value={format} onChange={(e) => setFormat(e.target.value)}>
                  {c.fFormats.map((f) => (
                    <option key={f.value} value={f.value}>{f.label}</option>
                  ))}
                </select>
              </div>
              <div className="am-field">
                <label htmlFor="sp-bn">{c.fBottleneck}</label>
                <textarea
                  id="sp-bn"
                  className="am-textarea"
                  placeholder={c.fBottleneckPh}
                  value={bottleneck}
                  onChange={(e) => setBottleneck(e.target.value)}
                />
              </div>
              <label className="am-consent">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  {c.fConsent} (<Link href="/privacy">Privacy</Link>)
                </span>
              </label>
              {err && <div role="alert" className="am-stack"><div className="am-err">{err}</div><div>{booking}</div></div>}
              <div>
                <button type="submit" className="am-btn" disabled={busy}>
                  {busy ? c.fSending : c.fSubmit}
                </button>
              </div>
            </form>
          </>
        )}
      </section>

      <section className="am-shell">
        <div className="am-section-head">
          <span className="am-label">{c.faqEyebrow}</span>
        </div>
        <div className="am-faq am-narrow">
          {c.faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
