---
id: lf08-brief-and-critic
title: One prompt is a lie: the 10-section brief and critic rules behind every Claude motion graphic
summary: The BRIEF.md template, critic rules M4 to M12, 12 first-render checks and two starter prompts from the LF08 video.
dm_word: BRIEF
video: Tn60wACjIXw
video_title: Claude Motion Graphics Are NOT One Prompt (My Real Pipeline)
lf: 08
related: 104-claude-code-edit-7-steps, 97-12-motion-libraries, 71-opus-5-5-video-prompts, lf09-claude-edit-system
added: 2026-12-17
checked: 2026-12-17
---

This is the written brief and the critic behind the motion graphics in my video "Claude Motion Graphics Are NOT One Prompt". One piece, one brief, one fresh session to build it, and a second fresh session that never saw the build to grade it. Paste the pieces below into your own setup.

The short version: the brief is the product, the builder never grades its own work, and you should expect about half your pieces to need another round. That is normal, not failure.

### 1. The 10-section brief

Write one brief per motion piece, before any code. Save it as `BRIEF.md` in the piece's folder and fill every section.

```prompt
# <piece id>: <one line that says what happens, e.g. "the post button gets locked">

Tier: 2D (GSAP) | 3D (Three.js) | template <name>. Answers: <which beat or note this piece is for>.

## 1. Format
<width>x<height>, 30 fps, <seconds> s (<frames> frames), no audio.
Where it sits in the frame and what must stay clear (title strip, face, captions).
VO it plays under: "<exact words>" <start> to <end> s.
Keep a piece at 8 s or less on screen. Longer needs a planned split on a cue word.

## 2. Facts
| On screen | Source (the sentence from the script, the take, or a proof shown before) |
|---|---|
| <every number, name, label, photo, logo> | <source> |
Anything not in this table does not go on screen.
Say what you left out on purpose and why.

## 3. Signature moments
1. **<the moment a viewer would rewind, in plain words, no effect names>.** <what happens, on which word>
2. <as many as the beats earn>

## 4. World
Palette with hex codes, materials with numbers (roughness, metalness), lights (key, fill, rim), the set.

## 5. Camera path
One continuous shot or the moves. Where each beat sits. Slow drift inside a beat,
fast whip between beats. No hard cuts.

## 6. Beats (cue times come from the word timings of the cut, never guessed)
1. <t0 to t1>: <what moves>.
2. <cue word at t>: <key action lands on the word, frame number>.
Last frame: a clean, strong still the next beat can take over from.

## 7. Throughout
The one connecting element that runs the whole piece (particles, a line, a glow).

## 8. Finish
Bloom on brights only and its threshold, tone mapping, grain, vignette, motion blur.

## 9. Verify
Snapshots at: the middle of every beat, both sides of every move and impact.
What to check in each still. Render once. Check the MP4 itself (frames + a 3-frame contact sheet:
start, signature moment, end). 3D: one critic pass and one fix round.

## 10. v2
Who asked for what, and the date. What changed and why. The earlier version stays next to it.
```

**The rule that saves you the most:** your model cannot invent a number and cannot draw a logo from memory. If a number or an asset is not in Facts, it doesn't go on screen. Real logos are the source file, never redrawn. A real person only appears through a photo or footage you supplied, untouched.

**One job per session:** one brief, one piece, one fresh session. Clean context means the model doesn't drag an old project into the new one.

### 2. The critic rules (M4 to M12)

The critic runs in a fresh session (I use Sonnet) with zero memory of the build. It grades each piece against these rules and returns PASS or a numbered fix list. Every rule is specific enough for a model to check on frames.

| Rule | What the critic checks |
|---|---|
| **M4 Speed curves** | Speed always changes: arrive slow enough to read, leave fast, never a linear ease. One lead movement with overlapping secondary ones, nothing starts or stops all at once. Anticipation and follow-through on big moves. Holds breathe with micro-motion. |
| **M5 Real facts and logos only** | Every number, label and name is in the script, the take or a proof already shown. A real logo is the source file, never redrawn. |
| **M6 Text dwell** | On-screen text stays up about 0.3 s per word, 0.7 s minimum, and never sits over busy picture without a plate. |
| **M7 On the cue** | The key action (bar lands, number locks, arrow hits) lands on its cue word within about 0.07 s. A piece that opens on a cut hands off with the same object on the same pixels, a camera move or a wipe, never a pop. |
| **M8 Original motion** | A concept, mechanism, comparison or hook beat is a custom motion piece, never a generic rounded text card (plain cards only for labels of 4 words or fewer). |
| **M9 No dead first second** | Something moves or blinks every ~0.2 s from frame 0. A 3D piece has a visible camera move on its cue word. No hold over ~0.7 s without micro-motion (a bob, a drift, a tick). |
| **M10 Sharp payoff** | The payoff frame is sharp: no motion blur or bloom on the revealed object, number or snap for at least 2 frames. Labels draw above the blur. |
| **M11 Zones and label size** | Title strip, face and caption zones stay clear. Labels are at least 28 px on the final 1080-wide frame (author them bigger if the piece gets scaled down). |
| **M12 Lit materials, clean end** | No flat black cutouts: lit materials with a rim light, a graphite backdrop instead of pure black. The final wide shows at most 2 labels. |

After the single pieces, a whole-video critic checks the full edit before you see it.

### 3. The 12 failures to check before your first render

The critic marked all 14 pieces of one 3D batch as FIX, because the model kept making the same mistakes. I wrote them down. Check each row on your contact sheet before you render.

| # | It fails if... | Fix |
|---|---|---|
| 1 | Nothing moves for the first second | Camera move from frame 0 (push 6 to 12%), small things pulsing every ~0.2 s, first object already mid-motion on frame 0 |
| 2 | A hold over ~0.7 s is frozen | Micro-motion: a small bob, 3 to 8 degrees of drift, a tick, a pulse on the cue word |
| 3 | The cue word has no camera move | A visible push, kick or whip on that frame, payoff and move within 2 frames |
| 4 | Blur covers the payoff | Keep it sharp for 2+ frames, cut boosted blur by about 60%, labels above the blur pass |
| 5 | Labels shrink below 28 px after scaling | Author at 42 px or more, check the final frame |
| 6 | Objects cross the title strip or the edges | Keep every object inside the safe area at every frame |
| 7 | Flat black or muddy picture | Lit materials (albedo at least #2a2c31, rim light), graphite backdrop, bloom only on real brights |
| 8 | The end is overloaded | At most 2 labels on the final wide, secondary labels faded or gone |
| 9 | A number rolls through wrong digits | One swap or crossfade, cap spring overshoot at 1.06 |
| 10 | The real thing is missing on frame 0 | A person story shows the person's photo, an article story the article top, on the first frame |
| 11 | Text flashes by | About 0.3 s per word, never under 0.7 s |
| 12 | The handoff pops | Frame 0 of a piece matches the last frame of the one before |

The model keeps making the same mistake until your rules say what to do instead. Write your failures down and have the critic check them every time.

### 4. The two starter prompts

The builder, one fresh session per piece:

```prompt
You build ONE motion piece. First write BRIEF.md with all 10 sections, Facts and
Signature moments first. Anything not in the Facts table does not go on screen:
no invented numbers, no logos drawn from memory. Take cue times from the word
timings of the cut. Snapshot the middle of every beat and both sides of every
move, check the 12-row list on the contact sheet, then render once. Return the
render path, the duration and one line on the signature moment.
```

The critic, a new session that never saw the build:

```prompt
You did not build this piece and you don't trust the builder. Read BRIEF.md and
the rules M4 to M12. Look at frames in pairs 0.2 s apart around every move and
every cue word. Check every number and logo against the Facts table. Return PASS,
or a numbered fix list: rule id, frame or time, what is wrong, the fix. Do not
fix anything yourself.
```

### 5. Three rules to steal

1. **Write your brief before you prompt anything.**Ten sections, with a Facts table so nothing gets invented.
2. **Never let your builder grade its own work.** Spin up a fresh critic with its own rules, and expect about half your pieces to need another round.
3. **Spend your 3D budget on the opener only.** One piece, about 4 to 8 seconds, then clean 2D.

Remotion, HyperFrames, GSAP and Three.js are the tools I build with in the video. The brief and the critic work with any stack, because they are plain text. HyperFrames is credited with its licence in [the five GitHub tools section](/free/claude-code-skills#74-five-github-tools).
