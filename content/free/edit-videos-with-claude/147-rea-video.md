---
id: 147-rea-video
title: Give Claude a video and get every shot reverse engineered, with a plan to remake it
summary: rea-video labels each shot as filmed, AI, 3D, code or screen recording and writes a remake plan in VIDEO.md.
short: 147
dm_word: CUT
added: 2026-12-15
checked: 2026-12-15
---

What happens if you give Claude a video and it reverse engineers every shot? rea-video tells you how each shot was made and writes you a plan to remake it. It splits the video into shots, measures the pixels on your own computer (frame cadence, sensor noise, whether the whole image moves as one flat plane, AI tags in the metadata), and only the shots it is unsure about get a visual check. Each shot gets a label: live footage, AI video, avatar, 3D or animation, code or template, or screen recording.

You get two files. `report.html` is for you, and `VIDEO.md` is for your AI: an open format that is layered, so an agent reads only what a question needs. The remake plan says which shots to film, which to generate with AI and which to build with code.

[github.com/JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) by JuneYaooo. Apache-2.0 licence. About 19,300 stars (checked 15 Dec 2026). It needs ffmpeg and Python 3.10 or newer.

Paste one line into Claude Code, with the path to your video

```prompt
Install https://github.com/JuneYaooo/rea-video, then break down this video: /path/to/video.mp4
```

Or install it as a Claude Code plugin, which adds the skill (the agent still installs the CLI the first time it runs a breakdown)

```bash
claude plugin marketplace add JuneYaooo/rea-video
claude plugin install rea-video@rea-video
```

Or in Codex

```bash
codex plugin marketplace add JuneYaooo/rea-video
codex plugin add rea-video@rea-video
```

Then ask for the remake plan (a starter prompt)

```prompt
Using the rea-video breakdown, read VIDEO.md and give me the remake plan for my own channel: which shots I film myself, which I generate with AI, which I build with code, and what I need to record or supply for each.
```

- Free. Tools-only mode is offline and costs nothing beyond your normal Claude Code usage.
- A video-capable model (Gemini or Doubao) is optional. It makes the live, AI and 3D calls more accurate and adds a reverse-engineered prompt for every shot. You pay that provider for it.
- The accuracy figures in the README are the author's own tests, not mine. By the author's numbers, tools alone are usually enough on original files, but videos downloaded from platforms are recompressed and want a visual check, which is why Claude looks at the uncertain shots.
- When I tested it on 3 Dec 2026, the first run downloaded about 200 MB of audio models, and Claude asked for permission a few times during the install.
- Use it on your own videos or with permission. The README says it is for learning a video's structure, pacing and techniques, then remaking it with material you have the rights to. Do not reuse other people's footage, music, characters or likeness.
- The README warns that the author has not launched any cryptocurrency token. Any token using the project's name is not affiliated with it.
- It works on one video at a time. It writes the plan and does not render a video.
- This is not the same as the app-cloning "Reverse Engineer Anything" tool from short 44.

Links (checked 15 Dec 2026)

- [README: quick start and what it can break down](https://github.com/JuneYaooo/rea-video)
- [The VIDEO.md format](https://videomd.github.io/videomd/)
