---
id: 146-video-explainer
title: Turn a doc into a 1 minute video with video-explainer
summary: A free skill by Peter Yang that takes a doc, a link or a topic and makes a short explainer video with script, voiceover and visuals.
short: 146
dm_word: CUT
added: 2026-12-23
checked: 2026-12-23
---

You have a doc nobody reads. video-explainer is a free skill by Peter Yang that turns a doc, a link or a topic into a video of about a minute. It checks the facts, writes the script, makes the voiceover and the visuals, and runs 10 automated checks. Before you see a draft, a second agent reviews the frames and sends back anything that looks like a slide deck or clip art.

[github.com/petergyang/video-explainer](https://github.com/petergyang/video-explainer) by Peter Yang. MIT licence.

Install it (paste this into Claude Code)

```prompt
Install the /video-explainer skill globally from https://github.com/petergyang/video-explainer
```

Or install it from the terminal

```bash
npx skills add petergyang/video-explainer --skill video-explainer --global --yes
```

Then ask for a video (an example prompt, swap in your own doc)

```prompt
/video-explainer Turn this into a vertical 9:16 video of about 60 seconds, in the Motion style, with captions and the free local voiceover: [paste your doc, a link or a topic]
```

- Install first: ffmpeg, Python 3.10 or newer and Node.js 22 or newer. The skill checks for them on its first run and offers to install what is missing.
- Plan for about 400 MB of disk space, or about 1.4 GB with the free local voiceover.
- Three styles: Motion (the default), Illustrated and 3D.
- A Gemini API key with billing is optional. It adds a more expressive voice and generated music.
- The skill is free. Claude Code needs a paid Claude plan or an API key.

Links (checked 23 Dec 2026)

- [README: install and styles](https://github.com/petergyang/video-explainer)
- [Peter Yang's tutorial video](https://youtu.be/7I8B7CQky0Y)
