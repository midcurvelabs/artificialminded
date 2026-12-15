---
id: 100-teardown-3d
title: One photo in, a 3D machine you can take apart
summary: Teardown is a free Claude Code skill that builds a real machine from a photo as one offline, interactive 3D page.
short: 100
dm_word: 3D
added: 2026-11-04
checked: 2026-12-15
---

Teardown is a free skill for Claude Code. Give it a picture of a real machine and Claude builds it as one offline web page: the machine runs in the middle, every gauge reads the real numbers, and a button opens the part doing the work. Here is how to install it and how to get a good result.

### What you need

- Claude Code.
- Node.js 20 or newer.
- For the video: ffmpeg. For the sound: Python 3.

### 1. Install it

Install the skill

```bash
npx skills add elvarofficial/teardown -g -a claude-code
```

Then, one time only, run this inside the folder the skill was installed to

```bash
npm install && npx playwright install chromium
```

Not sure where that folder is? Ask Claude Code:

```prompt
Find the folder where the teardown skill was installed, run npm install and npx playwright install chromium there, and tell me when it is done.
```

Repo and skill file: [elvarofficial/teardown on GitHub](https://github.com/elvarofficial/teardown) by elvarofficial. Free, MIT licence. About 5,100 stars (checked 15 Dec 2026).

### 2. The one rule: bring a reference

Start from a reference, never from imagination.

A reference is a photo of the real machine, a cutaway drawing from a manual, or a clip of it running. Claude builds against it and compares its render with your picture, frame by frame.

Skip the reference and the machine comes out generic every time. The skill's own rule says it: a machine invented from a sentence looks like a toy, while the same model rebuilds a real one closely when it has something to match.

### 3. The build prompt

Attach your reference to the message, then paste this.

```prompt
Use the teardown skill. My reference is attached: <a photo, a manual cutaway or a clip of the real machine>.

First name the machine and find its real dimensions (sizes, tooth counts, link lengths). Then build it as one offline HTML page where every gauge reads from the same model that moves the parts, with a button that opens the part doing the work.

Compare your render with my reference frame by frame and fix every difference before you show me anything. Tell me what you matched and what you could not.
```

- Pick a machine with a clear job: an engine, a pump, a gearbox, a linkage. A picture where the parts are visible works best.
- Claude cannot watch the result, only look at frames. If something looks wrong, say which part and ask for another pass.

### Want to see one before you build?

The repo ships three finished machines: a V8 engine, a Cessna landing gear and a Strandbeest walker. From the skill folder:

```bash
node sims/build.mjs v8-live
node sims/build.mjs cessna-live
node sims/build.mjs strandbeest-live
```

Each one writes a single HTML file to `teardown-out/dist/`. Open it and press the buttons.

### 4. Follow-up prompts

Paste these one at a time after the first build.

Check the numbers

```prompt
List every real dimension you used and where it came from. Pick one gauge and show me by hand that it matches the motion on screen.
```

Open the working part

```prompt
Add a button that isolates the part doing the work right now and cuts it open, with the camera moving inside. Keep one accent color for the part that is moving.
```

Catch parts that pass through each other

```prompt
Render a still at every beat of the tour and look for parts passing through each other. Fix each one by changing a number in the parameters, not by hiding it with the camera.
```

Record the tour

```prompt
Record the guided tour as a 60 frames per second video with synced sound. Then read contact sheets of the final file and tell me what the encoder actually wrote.
```

Make it run on a laptop

```prompt
Test the live page on an integrated GPU. If it drops below 60 frames per second, add quality tiers and find the most expensive shader first.
```

### Why the numbers check out

In the Cessna landing gear, one rack move drives the whole mechanism. You can verify it with a calculator:

- 32 teeth x 4 mm module = 128 mm pitch diameter
- half the circumference = pi x 128 / 2 = 201 mm
- a 201 mm rack move turns the 32-tooth gear exactly half a turn

That is the point of the skill: every gauge reads from the same function that moves the parts, so nothing on screen can disagree with the motion.

### Early days

This repo was created on 30 October 2026, so it was brand new when I wrote this and the demos you saw are the author's own. Expect rough edges, read the skill file before you trust it with a big job, and look at every frame yourself before you share a video.

### Credits and sources

Teardown is made by [elvarofficial](https://github.com/elvarofficial/teardown) and released under the MIT licence.

It is built on [whaleyxbt/claude-motion](https://github.com/whaleyxbt/claude-motion) (MIT, about 1,150 stars, checked 15 Dec 2026): the runtime, frame capture, sound engine and review rules come from there. The recorded sound samples are CC0 from Freesound, prepared by [Barty-Bart/motion-graphics](https://github.com/Barty-Bart/motion-graphics) (MIT, about 1,800 stars, checked 15 Dec 2026).

The prompts above are my own wording. The install command, the reference rule and the Cessna numbers come from the repo's README and [SKILL.md](https://github.com/elvarofficial/teardown/blob/main/SKILL.md). Repo, install command and licence first checked on 4 Nov 2026. The repo links, licences and star counts were re-checked on 15 Dec 2026.
