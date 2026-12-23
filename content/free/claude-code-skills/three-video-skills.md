---
id: three-video-skills
title: 3 free video skills for Claude Code (edit, animate, launch)
summary: video-use cuts your raw footage, HyperFrames writes motion video as HTML, and brag turns your project into a launch video.
dm_word: SKILLS
added: 2026-12-22
checked: 2026-12-22
---

Three free skills that turn Claude Code into a small video studio. One edits footage you filmed, one makes motion graphics from nothing, and one makes a launch video for something you built. All three are open source. Install one at a time and try it on something small.

All three need [FFmpeg](https://ffmpeg.org) on your machine. HyperFrames and brag also need Node.js 22 or newer.

**1. video-use: the editor.** You drop raw takes in a folder, talk to your agent, and get a `final.mp4` back. It removes filler words and dead air, burns in captions and checks its own cuts. About 32,600 stars, MIT licence.

Paste this into Claude Code. It is the setup prompt from the repo's README

```prompt
Set up https://github.com/browser-use/video-use for me.

Read install.md first to install this repo, wire up ffmpeg, register the skill with whichever agent you're running under, and set up the ElevenLabs API key: ask me to paste it when you need it. Then read SKILL.md for daily usage, and always read helpers/ because that's where the editing scripts live. After install, don't transcribe anything on your own. Just tell me it's ready and wait for me to drop footage into a folder.
```

- It needs an ElevenLabs API key, because it transcribes your footage with ElevenLabs. Check what your plan includes before you feed it hours of takes.
- It colour grades every segment by default. If you want your footage to keep its own colours, say so in your first message.

**2. HyperFrames: the motion.** Claude writes the video as HTML, and HyperFrames renders it to MP4. It is made by HeyGen. About 111,000 stars, Apache-2.0 licence.

Install the skills (pick "Core Skills" when it asks)

```bash
npx skills add heygen-com/hyperframes
```

Then try this

```prompt
Using HyperFrames, make a 10 second vertical video that explains one thing my project does. Show me a preview before you render the MP4.
```

- Needs Node.js 22.19 or newer and FFmpeg. Rendering runs on your own machine.
- HyperFrames also has a paid Studio app and cloud features. You do not need them for this.

**3. brag: the launch video.** Run it inside a project you built and it makes a short launch video with music, plus share copy. About 24,700 stars, MIT licence.

In Claude Code, install it as a plugin

```bash
claude plugin marketplace add latent-spaces/brag
claude plugin install brag@brag
```

Then open your project and run

```prompt
/brag
```

- Needs Node.js 22 or newer and FFmpeg.
- Watch the whole video before you post it. Check that every claim in it is true for your project.

Links (checked 22 Dec 2026)

- [video-use](https://github.com/browser-use/video-use)
- [HyperFrames](https://github.com/heygen-com/hyperframes)
- [brag](https://github.com/latent-spaces/brag)
