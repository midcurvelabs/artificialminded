---
id: lf24-motion-repos-blind-test
title: 10 free GitHub repos for better Claude motion graphics, and the 4 I would use
summary: I gave 10 free repos and plain Claude the same two prompts, then judged the clips blind. My verdict on each, with install lines.
dm_word: REPOS
lf: 24
video: xo3H428uhKY
video_title: I Gave Claude 10 Free Motion Graphics Repos. I'd Only Use 4.
related: lf09-claude-edit-system, 97-12-motion-libraries, 104-claude-code-edit-7-steps
added: 2026-12-17
checked: 2026-12-17
---

Claude can make a motion graphic by itself, and most of the time it looks like slop. So I found 10 free GitHub repos that claim to fix that, gave each one the same two prompts, and watched the 11 clips blind (the 10 repos plus plain Claude), without knowing which repo made which. After each clip I put it in one bucket: use it, sometimes, or skip.

Below are the two prompts, so you can run the same test, and my verdict on every repo, in my own words from the blind watch. It is one run per repo and my taste, not a benchmark.

### The two test prompts

Same prompts for every repo. One is a text graphic, one has no words on screen.

```prompt
Make a 10 second motion graphic, 1920x1080, 30 fps, no sound. Three lines of text: "Claude forgets." "Your files don't." "So write it down." End on the last line. Render an MP4.

Use any skills installed in this project. Install packages only inside this folder. Don't ask me anything, make every choice yourself. Save the final video as out.mp4 in this folder.
```

```prompt
Make a 10 second motion graphic, 1920x1080, 30 fps, no sound, no words on screen. A chat box fills up with message bubbles until it is full. The old bubbles get squeezed into one small card. The card drops into a folder and the folder closes. End on the closed folder. Render an MP4.

Use any skills installed in this project. Install packages only inside this folder. Don't ask me anything, make every choice yourself. Save the final video as out.mp4 in this folder.
```

How I ran it: one clean folder per repo, only that repo installed, plain Claude Code in each. Plain Claude, with no repo, was the baseline. If you run it yourself, use a fresh folder per repo so the skills do not mix.

### Use it (4)

**[Cinetic](https://github.com/Leonxlnx/cinetic)**: script, animation, music cut and an export check, in one skill. 2,893 stars, MIT (checked 17 Dec 2026).

```bash
npx skills add Leonxlnx/cinetic --skill cinetic-studio
```

My verdict: use it. "The text one is not just text on screen; it also has some other motion in there", and the graphics one is "better graphic design" than the earlier clips.

**[Huashu Motion](https://github.com/alchaincyf/huashu-motion)**: launch films with music, built in HTML. 3,761 stars, MIT (checked 17 Dec 2026).

```bash
npx skills add alchaincyf/huashu-motion
```

My verdict: use it. "The text actually visualizes the forgetting", and the graphics had "more motion than the other ones we had, more dynamic".

**[Anidoodle](https://github.com/alexgreensh/anidoodle)**: 32 hand-made looks, drawn in code. 3,247 stars, Apache-2.0 (checked 17 Dec 2026).

```bash
/plugin marketplace add alexgreensh/anidoodle
/plugin install anidoodle@alexgreensh-anidoodle
```

My verdict: use it. "This one has a style. It doesn't look like the standard slop."

**[Motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing)**: measured easing plus checks that fail slide-like films. 2,291 stars, Apache-2.0 (checked 17 Dec 2026).

```bash
git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing
```

My verdict: use it. I liked that the text has layers: "it has the text and it has a background, and then it merges into it". I would "take some lessons from this and put it into my own system".

### Sometimes (3)

**[OpenFilm](https://github.com/openfilm/openfilm)**: the agent builds the film, you change shots by hand. 10,874 stars, MIT (checked 17 Dec 2026). Needs Node 22.2 or newer and ffmpeg.

```bash
npx skills add openfilm/openfilm
```

My verdict: sometimes. "It is within a certain brand, it's pretty nice, but it's not really the pro look I'm looking for. It still looks a little bit like slop."

**[Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar)**: 99 film styles, each with its own prompt. 30,564 stars, mixed licence (checked 17 Dec 2026). Needs Node 20 or newer, ffmpeg 7 or newer and Python 3.11 or newer.

```bash
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab
```

My verdict: sometimes. The graphic clip "really stands out to me, totally different than the rest". "This is not really my style, but I see places where this could be used."

Licence, read from the repo's LICENSE file on 17 Dec 2026 (my reading, not legal advice): films you make with the library are yours, commercial films included, and need no credit. The style documents and prompts are CC BY-NC 4.0, so do not resell them. Music, footage and fonts inside a demo keep their own terms, and the Claude mascot (Clawd) is not covered by any licence there.

**[Video ShotCraft](https://github.com/Vincentwei1021/video-shotcraft)**: 124 recipe cards and 150 shots, built on Remotion. 27,665 stars, Apache-2.0 (checked 17 Dec 2026).

```bash
npx skills add Vincentwei1021/video-shotcraft
```

My verdict: sometimes. "I do like the graphics and the motion. There's a lot of motion happening, and the screens actually change." But "it's not something that makes me say, yes, I want this".

### Skip (3, plus plain Claude)

**[Manim](https://github.com/ManimCommunity/manim)**: maths and diagrams, the 3Blue1Brown look. 44,352 stars, MIT (checked 17 Dec 2026). I installed it with pip (manim 0.22.1) and told Claude to use it.

My verdict: skip. "It kind of looks like slop. I would not use this one."

**[GSAP skills](https://github.com/greensock/gsap-skills)**: GreenSock's official skills for using GSAP correctly. 20,075 stars, MIT (checked 17 Dec 2026).

```bash
npx skills add https://github.com/greensock/gsap-skills
```

My verdict: skip. "All the rest kind of looks like slop to me. This is something Claude could have made by itself."

**[LottieFiles motion-design-skill](https://github.com/LottieFiles/motion-design-skill)**: timing, easing and choreography rules for the agent. 4,672 stars, MIT (checked 17 Dec 2026).

```bash
npx skills add LottieFiles/motion-design-skill
```

My verdict: skip. "The graphics look very standard compared to all the others we've seen."

**Plain Claude, no repo**: skip. "The motion doesn't stand out to me either. I've seen others of the 10 that are better."

### How to use this

- Start with the four "use it" repos. Run your own two prompts in each, in a fresh folder, and keep the one whose clips you would post.
- Judge blind if you can. Ask someone to rename the files, or shuffle them, so you do not pick the repo you already like.
- A repo that fails these two prompts can still be right for another job, so test it on your own.
- Read each licence before you use a film commercially. Star counts and licences above were checked on 17 Dec 2026 and will move.

### Keep reading

The full Claude edit system is in [My full Claude edit system](/free/edit-videos-with-claude#lf09-claude-edit-system). More motion libraries are in [12 motion libraries](/free/edit-videos-with-claude#97-12-motion-libraries), and the 7-step edit flow is in [Edit your videos with Claude Code](/free/edit-videos-with-claude#104-claude-code-edit-7-steps).
