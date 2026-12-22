---
id: hyperframes-one-sentence
title: A video from one sentence with Claude Code and HyperFrames
summary: Install one free skill, type one sentence, get a rendered video. Then change it with one more line.
dm_word: CUT
added: 2026-12-22
checked: 2026-12-22
---

Claude Code can make a short motion video from a single sentence. It writes the video as a web page, and HyperFrames, a free open source skill from HeyGen, renders that page to an MP4 on your own computer.

You need Claude Code (a paid Claude plan or an API key), Node.js 22.19 or newer and [FFmpeg](https://ffmpeg.org).

**1. Install the skill.** Pick "Core Skills" when it asks.

```bash
npx skills add heygen-com/hyperframes
```

**2. Type one sentence** in an empty folder. These are the sentences from the reel.

```prompt
Make me a 6 second vertical video of a neon synthwave city at night where the words SHIP IT slam into the sky.
```

```prompt
Make me a 6 second vertical video of a paper cut-out mountain sunrise with the words NEW VERSION popping up.
```

For the reel, each sentence went to Claude with a short note on how to work: use the HyperFrames skill, make it 1080 by 1920 at 30 frames a second, draw everything in code and use your own taste for the rest. Add that line if Claude does not pick up the skill by itself.

**3. Change it with one more line.** Stay in the same session.

```prompt
Make it snow, and change the words to IT WORKS.
```

**What to expect**

- Claude writes the files, checks a few frames and then renders. A clip of a few seconds takes some minutes, not seconds.
- You will not get the same picture twice. Run it again, or say what to change.
- Watch the whole video before you post it, and read every word on screen.
- HyperFrames also has a paid Studio app and cloud features. You do not need them for this.

Link (checked 22 Dec 2026): [HyperFrames](https://github.com/heygen-com/hyperframes)
