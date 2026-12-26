---
id: faceless-openfilm
title: Fix any shot by hand after your agent cuts the video, with OpenFilm
summary: A free video editor with an agent in it: the agent cuts, you move titles and change colours yourself, and they stay.
dm_word: CUT
added: 2026-12-26
checked: 2026-12-26
---

OpenFilm is a video editor where the agent and you work on the same film. It cuts, you point at things and change them by hand.

[github.com/openfilm/openfilm](https://github.com/openfilm/openfilm) by the OpenFilm contributors. MIT licence. [Download the desktop app](https://openfilm.dev/).

### Try it on a trip

Give the agent a folder of clips you are happy to share with the AI service behind it, then paste

```prompt
Cut a short trailer from these clips. Open with the drive, put the trip name over it, then cut to the view from above. Use only my files.
```

### Then change it yourself

In the Edit view, select the title in the preview, drag it where you want it and pick a new colour. OpenFilm saves hand changes to text, colour, position and size [on the clip](https://github.com/openfilm/openfilm#how-it-works), so they still apply if the agent rewrites that shot.

To change another shot, point at it and ask

```prompt
Make this shot a split screen. Put one clip from each day side by side, in order.
```

### With your own Claude Code or Codex

Add the skill in your project. It needs Node 22.2 or newer and FFmpeg.

```bash
npx skills add openfilm/openfilm
```

### What it costs

Making, editing and rendering happen on your computer for free. Generating voice-over, music, pictures or video uses your own keys with a service such as ElevenLabs, OpenAI or Google, which bills you, or credits in an OpenFilm account. Your coding agent uses your plan or credits.
