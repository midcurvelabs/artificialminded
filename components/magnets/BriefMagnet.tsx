"use client";

// BRIEF magnet: the 10-section brief template and the critic rules from RikGPT LF08
// "The One-Prompt Lie". Source of every line and number:
// rik-docs 02_projects/RikGPT/youtube/08-one-prompt-lie/comment-doc-brief.md (numbers checked
// against that video's _video.md fact check). Change the vault doc first, then this file.

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

// Set these when the videos are live. null renders a "[link when live]" placeholder.
const LF08_URL: string | null = null;
const LF07_URL: string | null = null;

type Who = "you" | "claude";
const FLOW: { a: Who; t: string }[] = [
  { a: "you", t: "Film. Sit down, hit record, talk. One honest take, retakes are fine." },
  { a: "you", t: "Drop the video in a folder on your computer. Your job is done for a while." },
  { a: "claude", t: "Transcribes it." },
  { a: "claude", t: "Cuts the ums, flubs and retakes, but keeps your natural ad-libs." },
  { a: "claude", t: "Puts proof on every claim you make." },
  { a: "claude", t: "Generates the motion graphics, one brief per piece." },
  { a: "claude", t: "An automated critic checks the full edit before you see it." },
  {
    a: "you",
    t: 'Watch the cut and leave notes ("that zoom feels slow", "leftover frames here", "this layout is off"). Claude fixes them, writes the captions and queues the video.',
  },
];

const STACK: [string, string][] = [
  ["Remotion", "Runs the master timeline: talking head, cuts and overlays line up there."],
  ["HyperFrames", "Generates the 2D motion overlays: plain HTML and CSS, animated with GSAP."],
  ["Three.js", "Plugs in for 3D openers."],
  ["1080x1920 at 30 fps", "Shorts render vertical."],
  ["Seek-safe", "Every frame is a pure function of time, so jumping to any second always gives the exact same frame."],
];

const HEAD = `# <piece id>: <one line that says what happens, e.g. "the post button gets locked">

Tier: 2D (GSAP) | 3D (Three.js) | template <name>. Answers: <which beat or note this piece is for>.`;

const SECTIONS: { n: string; why: string; body: string }[] = [
  {
    n: "Format",
    why: "Size, length, and the words it plays under.",
    body: `<width>x<height>, 30 fps, <seconds> s (<frames> frames), no audio.
Where it sits in the frame and what must stay clear (title strip, face, captions).
VO it plays under: "<exact words>" <start> to <end> s.
Keep a piece at 8 s or less on screen. Longer needs a planned split on a cue word.`,
  },
  {
    n: "Facts",
    why: "The gate. Nothing off this table goes on screen.",
    body: `| On screen | Source (the sentence from the script, the take, or a proof shown before) |
|---|---|
| <every number, name, label, photo, logo> | <source> |
Anything not in this table does not go on screen.
Say what you left out on purpose and why.`,
  },
  {
    n: "Signature moments",
    why: "The moment a viewer would rewind.",
    body: `1. **<the moment a viewer would rewind, in plain words, no effect names>.** <what happens, on which word>
2. <as many as the beats earn>`,
  },
  {
    n: "World",
    why: "The look, in numbers.",
    body: `Palette with hex codes, materials with numbers (roughness, metalness), lights (key, fill, rim), the set.`,
  },
  {
    n: "Camera path",
    why: "One shot, how it moves.",
    body: `One continuous shot or the moves. Where each beat sits. Slow drift inside a beat,
fast whip between beats. No hard cuts.`,
  },
  {
    n: "Beats",
    why: "Cue times from the cut's word timings, never guessed.",
    body: `1. <t0 to t1>: <what moves>.
2. <cue word at t>: <key action lands on the word, frame number>.
Last frame: a clean, strong still the next beat can take over from.`,
  },
  {
    n: "Throughout",
    why: "The thread that ties it together.",
    body: `The one connecting element that runs the whole piece (particles, a line, a glow).`,
  },
  {
    n: "Finish",
    why: "The polish pass.",
    body: `Bloom on brights only and its threshold, tone mapping, grain, vignette, motion blur.`,
  },
  {
    n: "Verify",
    why: "Check on stills, render once.",
    body: `Snapshots at: the middle of every beat, both sides of every move and impact.
What to check in each still. Render once. Check the MP4 itself (frames + a 3-frame contact sheet:
start, signature moment, end). 3D: one critic pass and one fix round.`,
  },
  {
    n: "v2",
    why: "Who asked for what, and why.",
    body: `Who asked for what, and the date. What changed and why. The earlier version stays next to it.`,
  },
];

const TITLES: Record<string, string> = {
  Beats: "Beats (cue times come from the word timings of the cut, never guessed)",
};

const TEMPLATE =
  HEAD +
  "\n\n" +
  SECTIONS.map((s, i) => `## ${i + 1}. ${TITLES[s.n] ?? s.n}\n${s.body}`).join("\n\n") +
  "\n";

const RULES: [string, string, string][] = [
  ["M4", "Speed curves", "Speed always changes: arrive slow enough to read, leave fast, never a linear ease. One lead movement with overlapping secondary ones, nothing starts or stops all at once. Anticipation and follow-through on big moves. Holds breathe with micro-motion."],
  ["M5", "Real facts and logos only", "Every number, label and name is in the script, the take or a proof already shown. A real logo is the source file, never redrawn."],
  ["M6", "Text dwell", "On-screen text stays up about 0.3 s per word, 0.7 s minimum, and never sits over busy picture without a plate."],
  ["M7", "On the cue", "The key action (bar lands, number locks, arrow hits) lands on its cue word within about 0.07 s. A piece that opens on a cut hands off with the same object on the same pixels, a camera move or a wipe, never a pop."],
  ["M8", "Original motion", "A concept, mechanism, comparison or hook beat is a custom motion piece, never a generic rounded text card (plain cards only for labels of 4 words or fewer)."],
  ["M9", "No dead first second", "Something moves or blinks every ~0.2 s from frame 0. A 3D piece has a visible camera move on its cue word. No hold over ~0.7 s without micro-motion (a bob, a drift, a tick)."],
  ["M10", "Sharp payoff", "The payoff frame is sharp: no motion blur or bloom on the revealed object, number or snap for at least 2 frames. Labels draw above the blur."],
  ["M11", "Zones and label size", "Title strip, face and caption zones stay clear. Labels are at least 28 px on the final 1080-wide frame (author them bigger if the piece gets scaled down)."],
  ["M12", "Lit materials, clean end", "No flat black cutouts: lit materials with a rim light, a graphite backdrop instead of pure black. The final wide shows at most 2 labels."],
];

const FAILS: [string, string][] = [
  ["Nothing moves for the first second", "Camera move from frame 0 (push 6 to 12%), small things pulsing every ~0.2 s, first object already mid-motion on frame 0"],
  ["A hold over ~0.7 s is frozen", "Micro-motion: a small bob, 3 to 8 degrees of drift, a tick, a pulse on the cue word"],
  ["The cue word has no camera move", "A visible push, kick or whip on that frame, payoff and move within 2 frames"],
  ["Blur covers the payoff", "Keep it sharp for 2+ frames, cut boosted blur by about 60%, labels above the blur pass"],
  ["Labels shrink below 28 px after scaling", "Author at 42 px or more, check the final frame"],
  ["Objects cross the title strip or the edges", "Keep every object inside the safe area at every frame"],
  ["Flat black or muddy picture", "Lit materials (albedo at least #2a2c31, rim light), graphite backdrop, bloom only on real brights"],
  ["The end is overloaded", "At most 2 labels on the final wide, secondary labels faded or gone"],
  ["A number rolls through wrong digits", "One swap or crossfade, cap spring overshoot at 1.06"],
  ["The real thing is missing on frame 0", "A person story shows the person's photo, an article story the article top, on the first frame"],
  ["Text flashes by", "About 0.3 s per word, never under 0.7 s"],
  ["The handoff pops", "Frame 0 of a piece matches the last frame of the one before"],
];

const PROMPTS: { id: string; label: string; text: string }[] = [
  {
    id: "builder",
    label: "Builder (one fresh session per piece)",
    text: `You build ONE motion piece. First write BRIEF.md with all 10 sections, Facts and
Signature moments first. Anything not in the Facts table does not go on screen:
no invented numbers, no logos drawn from memory. Take cue times from the word
timings of the cut. Snapshot the middle of every beat and both sides of every
move, check the 12-row list on the contact sheet, then render once. Return the
render path, the duration and one line on the signature moment.`,
  },
  {
    id: "critic",
    label: "Critic (a new session that never saw the build)",
    text: `You did not build this piece and you don't trust the builder. Read BRIEF.md and
the rules M4 to M12. Look at frames in pairs 0.2 s apart around every move and
every cue word. Check every number and logo against the Facts table. Return PASS,
or a numbered fix list: rule id, frame or time, what is wrong, the fix. Do not
fix anything yourself.`,
  },
].map((p) => ({ ...p, text: p.text.replace(/\n/g, " ") }));

// Pass counts across the ~105 pieces, as said in the video.
const PASSES: [string, number][] = [
  ["v1", 45],
  ["v2", 54],
  ["v3", 3],
  ["v4", 2],
  ["v5", 1],
];

const COSTS: [string, string][] = [
  ["2D piece, average", "about $2.40"],
  ["3D piece, average", "about $4.81"],
  ["Cheapest piece", "$0.26"],
  ["Most expensive 3D piece", "$6.91"],
  ["Whole short with 3D motion", "$24.6"],
  ["Whole short, 2D only", "$12.7"],
  ["Whole short, no motion", "$5.9"],
];

const STEAL: [string, string][] = [
  ["Write your brief before you prompt anything.", "Ten sections, with a Facts table so nothing gets invented."],
  ["Never let your builder grade its own work.", "Spin up a fresh critic with its own rules, and expect about half your pieces to need another round."],
  ["Spend your 3D budget on the opener only.", "One piece, about 4 to 8 seconds, then clean 2D."],
];

const STORE = "am-brief-checks";

function Link({ href, children }: { href: string | null; children: React.ReactNode }) {
  if (!href) return <span className="am-ghost">[link when live]</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function CopyButton({ text, label, onCopy }: { text: string; label: string; onCopy: () => void }) {
  const [done, setDone] = useState(false);
  async function go() {
    onCopy();
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {}
  }
  return (
    <button type="button" className="am-copy" onClick={go}>
      {done ? "Copied" : label}
    </button>
  );
}

export default function BriefMagnet({ keyword }: { keyword: string }) {
  const [cur, setCur] = useState(1);
  const [ticks, setTicks] = useState<Record<number, boolean>>({});
  const seen = useRef(new Set<number>());
  const finished = useRef(false);

  useEffect(() => {
    try {
      setTicks(JSON.parse(localStorage.getItem(STORE) || "{}"));
    } catch {}
  }, []);

  const s = SECTIONS[cur];
  const maxPass = Math.max(...PASSES.map(([, n]) => n));

  function open(i: number) {
    setCur(i);
    if (!seen.current.has(i)) {
      seen.current.add(i);
      track("magnet_engaged", keyword, { section: i + 1, sections_seen: seen.current.size });
    }
  }

  function tick(i: number, on: boolean) {
    const next = { ...ticks, [i]: on };
    setTicks(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {}
    if (!finished.current && FAILS.every((_, j) => next[j])) {
      finished.current = true;
      track("magnet_finish", keyword);
    }
  }

  return (
    <>
      <p className="am-lede">
        This is the template and the rules from my video &ldquo;The One-Prompt Lie&rdquo;. Every motion graphic in that
        video, and in my shorts, starts with this brief and gets graded by these rules before I ever see it.{" "}
        <b>Watch the video first if you haven&rsquo;t:</b> <Link href={LF08_URL}>The One-Prompt Lie</Link>.
      </p>

      {/* 1. Short version */}
      <section className="am-sec">
        <div className="am-label">01 // The short version</div>
        <h2 className="am-h2">One prompt is a lie</h2>
        <p className="am-body">
          You&rsquo;ve seen the posts: one prompt and an AI edits the whole video. That&rsquo;s a lie. What actually
          works is a written brief and a critic that doesn&rsquo;t trust the builder.
        </p>
        <ul className="am-bullets">
          <li>
            <b>The brief is the product.</b> The animation is just what comes out of a good brief.
          </li>
          <li>
            <b>The builder never grades its own work.</b> A fresh critic with zero memory of the build does.
          </li>
          <li>
            <b>Expect about half your pieces to need another round.</b> That&rsquo;s normal, not failure.
          </li>
        </ul>
      </section>

      {/* 2. How it works */}
      <section className="am-sec">
        <div className="am-label">02 // How it works</div>
        <h2 className="am-h2">You only touch it twice</h2>
        <div>
          <div className="am-meter" aria-hidden="true">
            {FLOW.map((x, i) => (
              <i key={i} data-a={x.a === "you" ? "rik" : "claude"} />
            ))}
          </div>
          <div className="am-cap">8 steps. You film and drop the file, Claude does 3 to 7, you review.</div>
        </div>
        <ol className="am-flow">
          {FLOW.map((x, i) => (
            <li key={i} data-a={x.a}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span className="w">{x.a === "you" ? "You" : "Claude"}</span>
              <span className="t">{x.t}</span>
            </li>
          ))}
        </ol>
        <p className="am-body">
          Stop treating AI editing as a magic button. Treat it as a crew that needs tight instructions: what to do,
          when, and when to ask you.
        </p>
      </section>

      {/* 3. Stack */}
      <section className="am-sec">
        <div className="am-label">03 // The stack</div>
        <dl className="am-defs">
          {STACK.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 4a. Brief template */}
      <section className="am-sec">
        <div className="am-label">04 // The 10-section brief</div>
        <h2 className="am-h2">One brief per piece, written before any code</h2>
        <p className="am-body">
          Copy it into a file called <code>BRIEF.md</code> in the piece&rsquo;s folder and fill every section. Tap a
          section to see what goes in it.
        </p>
        <ol className="am-steps am-steps-5">
          {SECTIONS.map((x, i) => (
            <li key={x.n}>
              <button
                type="button"
                className="am-step am-step-sm"
                aria-current={cur === i ? "true" : undefined}
                onClick={() => open(i)}
              >
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <span className="t">{x.n}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="am-panel" aria-live="polite">
          <div>
            <div className="am-label">
              Section {cur + 1} of 10
            </div>
            <h2>{s.n}</h2>
          </div>
          <p className="am-rule">{s.why}</p>
          <div className="am-prompt">{s.body}</div>
          <div>
            <CopyButton
              text={TEMPLATE}
              label="Copy the full template"
              onCopy={() => track("magnet_copy", keyword, { target: "template" })}
            />
          </div>
        </div>
        <div className="am-callout">
          <div className="am-label">The rule that saves you the most</div>
          <p>
            Your model cannot invent a number and cannot draw a logo from memory. If a number or an asset is not in
            Facts, it doesn&rsquo;t go on screen. Real logos are the source file, never redrawn. A real person only
            appears through a photo or footage you supplied, untouched.
          </p>
        </div>
        <p className="am-body">
          <b>One job per session:</b> one brief, one piece, one fresh session. Clean context means the model
          doesn&rsquo;t drag an old project into the new one.
        </p>
      </section>

      {/* 4b. Critic rules */}
      <section className="am-sec">
        <div className="am-label">05 // The critic rules</div>
        <h2 className="am-h2">M4 to M12</h2>
        <p className="am-body">
          The critic runs in a fresh session (I use Sonnet) with zero memory of the build. It grades each piece against
          these rules and returns PASS or a numbered fix list. Every rule is specific enough for a model to check on
          frames.
        </p>
        <ul className="am-rules">
          {RULES.map(([id, name, text]) => (
            <li key={id}>
              <span className="id">{id}</span>
              <div>
                <b>{name}</b>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="am-body">Then a whole-video critic checks the full edit before you see it.</p>
      </section>

      {/* 12 failures */}
      <section className="am-build">
        <div className="am-label">PRE-RENDER CHECK //</div>
        <h3>The 12 failures to check yourself</h3>
        <p className="am-sub">
          The critic marked all 14 pieces of one 3D batch as FIX, because the model kept making the same mistakes. I
          wrote them down. Tick each row on your contact sheet before you render. Your ticks stay in this browser.
        </p>
        <ul className="am-checks">
          {FAILS.map(([fail, fix], i) => (
            <li key={i} className="am-check">
              <input type="checkbox" id={`f${i}`} checked={!!ticks[i]} onChange={(e) => tick(i, e.target.checked)} />
              <label htmlFor={`f${i}`}>
                <b>It fails if: {fail.charAt(0).toLowerCase() + fail.slice(1)}.</b> Fix: {fix}.
              </label>
            </li>
          ))}
        </ul>
        <p className="am-body am-tight">
          <b>The lesson:</b> the model keeps making the same mistake until your rules say what to do instead. Write your
          failures down and have the critic check them every time.
        </p>
      </section>

      {/* 5. Prompts */}
      <section className="am-sec">
        <div className="am-label">06 // Starter prompts</div>
        {PROMPTS.map((p) => (
          <div key={p.id} className="am-promptbox">
            <div className="am-label">{p.label}</div>
            <div className="am-prompt am-prompt-light">{p.text}</div>
            <CopyButton
              text={p.text}
              label="Copy prompt"
              onCopy={() => track("magnet_copy", keyword, { target: p.id })}
            />
          </div>
        ))}
      </section>

      {/* 6. Receipt */}
      <section className="am-sec">
        <div className="am-label">07 // The receipt</div>
        <h2 className="am-h2">An 11-day test, 15 to 26 October</h2>
        <div className="am-stats">
          <div>
            <b>123</b>
            <span>motion runs: 60 in 2D, 3 2D revisions, 60 in 3D</span>
          </div>
          <div>
            <b>~105</b>
            <span>finished pieces</span>
          </div>
          <div>
            <b>141</b>
            <span>logged renders, median about 15 s, fastest 5 s, slowest 90 s</span>
          </div>
          <div>
            <b>~3.1 s</b>
            <span>of render for every second of motion</span>
          </div>
        </div>
        <div>
          <div className="am-label">Pass counts across the ~105 pieces</div>
          <ul className="am-bars">
            {PASSES.map(([v, n]) => (
              <li key={v}>
                <span className="k">{v}</span>
                <span className="bar">
                  <i style={{ width: `${Math.max(2, (n / maxPass) * 100)}%` }} />
                </span>
                <span className="v">{n}</span>
              </li>
            ))}
          </ul>
          <div className="am-cap">Roughly half needed at least one fix.</div>
        </div>
        <p className="am-body">
          <b>The v5 was the mugshot opener:</b> v1 the brief, v2 a critic fix, v3 my own review note, v4 a critic
          recheck, v5 an engine lint fix. Five passes for one opener.
        </p>
      </section>

      {/* 7. Costs */}
      <section className="am-sec">
        <div className="am-label">08 // What it costs</div>
        <p className="am-body">
          API-equivalent numbers from my spend script: list prices, not an invoice. Opus 5.5 at $4 per million tokens
          in, $20 out, $0.20 cache read. I pay $200 a month for a subscription, so I don&rsquo;t pay these rates, but
          they&rsquo;re good for comparing tiers.
        </p>
        <dl className="am-costs">
          {COSTS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="am-body">Switching all 3D to 2D saved $166 in API cost, about 8%.</p>
      </section>

      {/* 8. Finding */}
      <section className="am-panel">
        <div>
          <div className="am-label">09 // The finding</div>
          <h2>3D didn&rsquo;t pay for itself</h2>
        </div>
        <p>
          3D motion hasn&rsquo;t shown any outperformance in my content. It costs about twice as much and takes more
          passes (about 55 builder turns for 3D vs about 36 for 2D), and the views didn&rsquo;t follow. Since 25 October
          I keep 3D to one piece per video, only in the opener. Motion is a craft choice. It gives your opening weight,
          but it won&rsquo;t grow your channel on its own. If someone sells you 3D motion as a growth hack, ask for
          their numbers first.
        </p>
        <div>
          <div className="am-label">Three rules to steal</div>
          <ol className="am-steal">
            {STEAL.map(([b, rest]) => (
              <li key={b}>
                <b>{b}</b> {rest}
              </li>
            ))}
          </ol>
        </div>
        <p className="am-rule">
          You film once, you review once, and your brief and your critic handle everything in between.
        </p>
      </section>

      {/* 9. Next */}
      <section className="am-sec">
        <div className="am-label">10 // Next</div>
        <ul className="am-next">
          <li>
            The video this came from: <Link href={LF08_URL}>The One-Prompt Lie</Link>
          </li>
          <li>
            The 3D side of it, Claude + Three.js: <Link href={LF07_URL}>watch on YouTube</Link>
          </li>
          <li>Subscribe on YouTube (RikOS) for the next round, and follow @rikgpt on Instagram.</li>
        </ul>
      </section>
    </>
  );
}
