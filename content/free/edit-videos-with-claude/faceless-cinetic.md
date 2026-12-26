---
id: faceless-cinetic
title: Make a launch film from a brief and keep the code, with Cinetic Studio
summary: A free motion design skill: your agent builds the film in code, so you can change one word and render again.
dm_word: CUT
added: 2026-12-26
checked: 2026-12-26
---

Cinetic Studio is a motion design skill for coding agents. You give a brief, and you get the film and the code to change it.

[github.com/Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) by Leonxlnx. MIT licence. The music and sound recordings it links to keep their own terms.

### Change one word first

In the [Jump example](https://github.com/Leonxlnx/cinetic/tree/main/examples/jump), the dot on the j jumps higher than the letters and lands in ink. In a local copy of the repo, open `examples/jump/ink.py` and change `ink = "Cobalt"` to `ink = "Coral"`. With Python 3.10 or later, check one frame

```bash
python -m pip install numpy skia-python opencv-python-headless
python examples/jump/ink.py --frame 270
```

With FFmpeg and libx264 installed, render the five seconds

```bash
python examples/jump/ink.py --output out/Coral.mp4
```

### Make your own

```bash
npx skills add Leonxlnx/cinetic --skill cinetic-studio
```

The local tools need Python 3.10 or later, FFmpeg with libx264 and ffprobe, and in your film project

```bash
python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless
```

Then give it one change the viewer can see

```prompt
Use $cinetic-studio to make a launch film for our page editor. Start with a straight line of text above a river photo. Show the words bending along the riverbank. Keep the whole sentence in view. Deliver the film, editable code and credits.
```

Swap in your feature and a picture you have the right to use.

### What it costs

The skill is free. Your Claude Code or Codex usage still counts.
