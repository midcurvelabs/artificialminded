---
id: lf36-opus-56-vs-55-sonnet-design-test
title: The 6 design skills and 7 briefs from my Opus 5.6 vs 5.5 vs Sonnet 5.6 blind test
summary: All 6 free design skills, with licences, the 7 briefs word for word and how to run the test blind.
dm_word: SKILLS
lf: 36
video: IvOKhRDSj-o
video_title: I Tested Claude Opus 5.6 vs Opus 5.5 vs Sonnet 5.6 (Blind)
added: 2026-12-22
checked: 2026-12-22
related: lf35-astra-vs-opus-motion-repos
---

I gave Claude Opus 5.6, Claude Opus 5.5 and Claude Sonnet 5.6 the same seven design and 3D briefs, one attempt each, then judged the pages without knowing which model made which. Six rounds used a free skill, the last one none. Here is everything you need to run it yourself.

### The 6 design skills

Stars checked 22 Dec 2026.

1. **Round 1, [Open 3D Skills](https://github.com/Moh4696/open-3d-skills)** by Moh4696: a pack of skills for 3D and animated websites. The whole pack was installed. MIT. About 820 stars.
2. **Round 2, [cutaway](https://github.com/Nyxera0x/cutaway)** by Nyxera0x: turns one picture into a 3D object that takes itself apart, built in three.js. MIT. About 660 stars.
3. **Round 3, [Shader Skills](https://github.com/gokayfem/shader-skills)** by gokayfem: writing and debugging GLSL shaders for WebGL. MIT. About 1,500 stars.
4. **Round 4, [Anatomy](https://github.com/wheresryan22/anatomy)** by wheresryan22: interactive isometric illustrations of machines and complex systems. MIT. About 32,600 stars.
5. **Round 5, [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design)** by Anthropic: design direction for web interfaces. Apache-2.0. Part of Anthropic's skills collection, about 210,800 stars for the whole repo.
6. **Round 6, [Impeccable](https://github.com/pbakaus/impeccable)** by pbakaus: a design vocabulary for your coding agent, with commands to polish and critique. Apache-2.0. About 129,600 stars.

The skills are free. The models are paid. Read each licence before commercial use.

### The 7 briefs

Each block is the full prompt, exactly as I sent it. Round 7 had no skill.

**Round 1: Tiny Planet, Bad Decisions**

```prompt
A cosy 3D planet with houses, trees and tiny people. Give me five buttons that each cause a different disaster, plus a rewind button that puts everything back.

Use only the installed skill. Output a self-contained static web page (index.html, or a bundled dist/) with relative paths and no paid APIs. No brand or model names anywhere. You pick the look.

You are running unattended: don't ask questions, make your own choices, deliver the web page only (no video renders), and have it working within 20 minutes.
```

**Round 2: What's Really Inside AI**

```prompt
A robot head that answers questions. Take it apart layer by layer to reveal what actually powers it: a very tired hamster in an absurdly over-engineered cockpit.

Use only the installed skill. Output a self-contained static web page (index.html, or a bundled dist/) with relative paths and no paid APIs. No brand or model names anywhere. You pick the look.

You are running unattended: don't ask questions, make your own choices, deliver the web page only (no video renders), and have it working within 20 minutes.
```

**Round 3: Jelly Choir**

```prompt
Five wobbly jelly creatures that sing. I poke, stretch and conduct them with the mouse, they harmonize using browser-generated sound, and one of them is always slightly off key.

Use only the installed skill. Output a self-contained static web page (index.html, or a bundled dist/) with relative paths and no paid APIs. No brand or model names anywhere. You pick the look.

You are running unattended: don't ask questions, make your own choices, deliver the web page only (no video renders), and have it working within 20 minutes.
```

**Round 4: The Hype Machine**

```prompt
Show how a boring product update becomes a "GAME CHANGER". I type a dull sentence, and it travels through a physical machine with levers, gauges and a hype dial before coming out the other end.

Use only the installed skill. Output a self-contained static web page (index.html, or a bundled dist/) with relative paths and no paid APIs. No brand or model names anywhere. You pick the look.

You are running unattended: don't ask questions, make your own choices, deliver the web page only (no video renders), and have it working within 20 minutes.
```

**Round 5: Do Not Press**

```prompt
A page with one big button labelled DO NOT PRESS. Every press escalates the consequences over 10 stages, ending with the whole page physically falling apart. Then offer a way to put it back together.

Use only the installed skill. Output a self-contained static web page (index.html, or a bundled dist/) with relative paths and no paid APIs. No brand or model names anywhere. You pick the look.

You are running unattended: don't ask questions, make your own choices, deliver the web page only (no video renders), and have it working within 20 minutes.
```

**Round 6: The Brick**

```prompt
Launch an ordinary red brick as if it's the most important tech product of the decade. Keynote-level polish, a 3D or animated brick, a spec sheet, three pricing tiers and a preorder button that does something unexpected.

Use only the installed skill. Output a self-contained static web page (index.html, or a bundled dist/) with relative paths and no paid APIs. No brand or model names anywhere. You pick the look.

You are running unattended: don't ask questions, make your own choices, deliver the web page only (no video renders), and have it working within 20 minutes.
```

**Round 7: The Winner's Trophy**

```prompt
Design a 3D-printable trophy for the winner of a blind AI design contest, within 120 x 120 x 180 mm, with a secret compartment. Include an explode slider, millimetre labels, hand-build steps and a working STL export.

Output a self-contained static web page (index.html, or a bundled dist/) with relative paths and no paid APIs. No brand or model names anywhere. You pick the look.

You are running unattended: don't ask questions, make your own choices, deliver the web page only (no video renders), and have it working within 20 minutes.
```

### How to run it blind

- Give every model the same brief, word for word. One attempt, no fixes.
- Use the same effort setting and the same time cap for every run. I used high effort and 20 minutes.
- Start from a clean setup: no personal instructions, memory, hooks, plugins or connectors.
- Run each build in its own empty folder, with only that round's skill in `.claude/skills/`.
- Shuffle the results for every round and remove model names from files, titles, comments and visible text.
- Keep the answer key in one file you do not open until you have picked winners and guessed the models.

This is the Claude Code command for one build, trimmed from my test runner. Swap the model name for each run and stop it yourself at 20 minutes.

```bash
CLAUDE_CODE_DISABLE_AUTO_MEMORY=1 claude -p "PASTE THE BRIEF HERE" --model claude-opus-5-6 --effort high --setting-sources project --strict-mcp-config --permission-mode auto
```

The other two model names are `claude-opus-5-5` and `claude-sonnet-5-6`.
