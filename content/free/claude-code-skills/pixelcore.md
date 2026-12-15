---
id: pixelcore
title: Make pixel art loops, stills and small games lit by code
summary: pixelcore is a free skill that builds pixel art stills, seamless loops and shareable games with a WebGL2 lighting engine.
dm_word: SKILLS
added: 2026-12-15
checked: 2026-12-15
---

A free skill that makes pixel art loops, stills and small games, lit by code. Nothing is drawn from sprite sheets. A WebGL2 engine inside the skill computes the light, so lamps glow, fog layers and shadows move. You can start from words alone, a photo, a sketch or a screenshot of your own game, and get back a still, a seamless loop as MP4 and GIF, or a small game packed as one HTML file you can share.

[github.com/xikhar/pixelcore](https://github.com/xikhar/pixelcore) by xikhar. MIT licence. About 3,000 stars (checked 15 Dec 2026).

Install for Claude Code

```bash
npx skills add xikhar/pixelcore -a claude-code
```

Or for every project

```bash
npx skills add xikhar/pixelcore -g
```

Check your machine can run it

```bash
node skills/pixelcore/scripts/selftest.mjs
```

Prompt 1: a loop (about 90 minutes of agent time)

```prompt
A 6-second seamless pixel loop of a cable-car station at dusk, its cars moving and its lamps coming on. Give me an MP4 and a GIF.
```

Prompt 2: your own street (about 45 minutes, attach a photo)

```prompt
Here is a photo of my street. Build a still of it at dawn in pixel art.
```

Prompt 3: a game you can share (about 90 minutes)

```prompt
A 480x270 side-scrolling platformer screen with one controllable character, and a single HTML file I can share.
```

- Free. The code is MIT.
- It is slow on purpose: the agent plans about 45 minutes for a still or a UI screen and about 90 for a loop, a film or a small game, and tells you so up front. Start it and walk away.
- Needs Node.js 22 or newer and Chrome or Chromium to run its scripts. ffmpeg is optional but needed for MP4 and GIF output. No npm packages to install.
- A long run uses a lot of your plan. Claude Code needs a paid Claude plan or an API key.
- The README's "Generated" gallery is image-model art, not engine output. Judge it by the "Made with the engine" gallery.

Link (checked 15 Dec 2026)

- [README: install, prompts, time plan, requirements](https://github.com/xikhar/pixelcore)
