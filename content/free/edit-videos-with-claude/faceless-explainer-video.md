---
id: faceless-explainer-video
title: Turn a topic into an explainer video with code, using Explainer Video
summary: Free templates your coding agent renders to MP4 on your computer, with voice and sound and no AI video credits.
dm_word: CUT
added: 2026-12-26
checked: 2026-12-26
---

Explainer Video is a skill with animation templates that your coding agent fills in and renders to MP4 on your own computer. No AI video credits.

[github.com/doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) by Crazy Mei (@CrazyKaomei). MIT licence. The project listed 133 templates when this was checked: 100+ in the style of YouTube explainer channels and 33 for launches, command line demos and Shorts.

### What you need

A coding agent (Claude Code, Codex, Cursor or Antigravity), Node.js, Python and FFmpeg.

### Install

Paste this into your agent

```prompt
Help me install https://github.com/doorlessai/explainer-video: clone it, run npm install, connect skills/explainer-video, and read SKILL.md.
```

### Make one short

```prompt
Using explainer-video, make a 25 second 9:16 explainer about [your topic] with narration and captions, export it as a 1080p MP4, and show me two or three frames before you call it done.
```

Check every number and claim in the script yourself before you publish.

### What to know

The free voice is edge-tts, which uses Microsoft's online speech service, so it needs a connection and your narration text is sent to it. The styles copy the look of known channels. Do not present your video as theirs.

### What it costs

The templates and default voice are free. Your agent still uses your plan or credits.
