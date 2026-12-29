---
id: 179-explainer-styles
title: Make a six-second explainer from one sentence
summary: Pick a style and turn a tiny scene into a vertical MP4 with Explainer Video.
short: 179
dm_word: CUT
added: 2026-12-29
checked: 2026-12-29
---

A cursor grabs a stick figure. The figure breaks free, steals the tool and turns it on the cursor.

I ran that scene on my Mac with the Desktop Stickman Studio template and Samantha, the Mac voice. The launch trailer and gallery are DoorlessAI’s own examples.

I counted 133 styles in [DoorlessAI’s Explainer Video project](https://github.com/doorlessai/explainer-video) on 26 December 2026. Start with one in the [style gallery](https://doorlessai.github.io/explainer-video/).

### Try it on your computer

You’ll need Node.js, Python, FFmpeg and a coding agent such as Claude Code or Codex. The templates are free. Your agent still uses your plan or credits.

In a fresh project folder, install the skill with the command from the project.

```sh
npx skills add doorlessai/explainer-video
```

Then give your agent a small scene.

> Use Explainer Video and the desktop-stickman-studio template. Make a vertical 1080 × 1920 clip about six seconds long. A cursor grabs a stick figure. The figure breaks free, steals the tool and turns it on the cursor. Show me a silent preview first. Check for overlapping text and export an MP4. Keep everything local and skip paid services.

Watch it once on your phone. Can you see the moment the stick figure takes the tool? If you miss it, ask for a longer hold on that moment before adding narration.

### Pick the voice separately

The default free voice uses Microsoft’s online edge-tts service, so your narration text leaves your computer. For private material, use a local recording or a voice installed on your device. Paid voice services cost extra.
