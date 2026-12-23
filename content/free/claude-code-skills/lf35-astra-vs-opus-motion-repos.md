---
id: lf35-astra-vs-opus-motion-repos
title: The 10 free motion graphics repos from my Astra vs Opus 5.6 blind test
summary: All 10 repos GPT-6.3 Astra and Claude Opus 5.6 each got, with licences, the two prompts and how to run it blind.
dm_word: SKILLS
lf: 35
video: sa3zJ8vZtvU
video_title: I Tested GPT-6.3 Astra vs Opus 5.6. It Wasn't Even Close.
added: 2026-12-22
checked: 2026-12-22
related: lf24-motion-repos-blind-test
---

I gave GPT-6.3 Astra (in Codex) and Claude Opus 5.6 (in Claude Code) the same 10 free GitHub repos for making motion graphics, then judged the clips without knowing which model made which. These are the 10 repos, in round order.

### The 10 repos

Stars checked 22 Dec 2026.

1. **[Remotion skills](https://github.com/remotion-dev/skills)**: Remotion's own agent skills, for video written in React. Free on GitHub. About 10,000 stars. The Remotion library itself is [free for individuals and companies of up to 3 people](https://www.remotion.dev/docs/license/faq).
2. **[GSAP skills](https://github.com/greensock/gsap-skills)**: GreenSock's official skills for GSAP animation. MIT. About 20,300 stars.
3. **[Bang Motion](https://github.com/bangtutorial/bang-motion)**: openers, promos and kinetic type, built as a single web page. MIT. About 3,900 stars.
4. **[LottieFiles motion design skill](https://github.com/LottieFiles/motion-design-skill)**: motion design principles such as timing, easing and choreography. MIT. About 4,900 stars.
5. **[MotionForge](https://github.com/aykutucesai/motionforge)**: a motion design toolkit for coding agents. MIT. About 330 stars.
6. **[Claude Motion Design](https://github.com/howseen-ai/claude-motion-design)**: motion design videos in pure code, with HTML, Playwright and ffmpeg. MIT. About 980 stars.
7. **[Huashu Motion](https://github.com/alchaincyf/huashu-motion)**: product launch films built by your coding agent. The description is in Chinese and English. MIT. About 3,800 stars.
8. **[motion2code](https://github.com/lovisdotio/motion2code)**: rebuilds a motion design video as SVG and GSAP code. MIT. About 380 stars.
9. **[Video ShotCraft](https://github.com/Vincentwei1021/video-shotcraft)**: product promos with Remotion, from a library of shot recipes. Apache-2.0. About 28,400 stars.
10. **[HyperFrames](https://github.com/heygen-com/hyperframes)**: HeyGen's open-source tool: write HTML, render MP4. Apache-2.0. About 111,900 stars.

The repos are free. The models are paid. Read each licence before commercial use.

### The prompt (every round except 8)

```prompt
Create a 10-second motion graphic: "One prompt before the limit."

A usage meter reads 97%. Someone types one last prompt, "make me a video", and hits Enter. The prompt drops off the screen and becomes a physical object. Follow it in one unbroken shot through a chain-reaction machine that turns it into a video, while the meter keeps climbing. One step before the video is finished, the meter hits 100% and everything freezes. A countdown appears: "Resets in 4:59:59". End with one surprise of your choice.

16:9, 1920x1080, 30fps. No cuts. No audio, no logos, no AI or company names. Use only the installed skill and its default stack. Install packages only inside this folder. Don't ask me anything, make every choice yourself. Save the final video as out.mp4 in this folder.
```

### The Round 8 prompt (rebuild a reference video)

Put your own short clip in the folder as `reference.mp4` first.

```prompt
Rebuild reference.mp4 as a 10-second motion graphic. 16:9, 1920x1080, 30fps. No audio, no logos, no AI or company names. Use only the installed skill and its default stack. Install packages only inside this folder. Don't ask me anything, make every choice yourself. Save the final video as out.mp4 in this folder.
```

### How to run it blind

- Give every model the same brief, word for word. One attempt, no fixes.
- Use the same effort setting and the same time cap for every run. I used high effort and 30 minutes.
- Start from a clean setup: no personal instructions, memory, hooks, plugins or connectors.
- Run each build in its own empty folder, with only that repo's skill added, plus whatever the tool ships with.
- Shuffle the results for every round and remove model names from files, titles, comments and visible text.
- Keep the answer key in one file you do not open until you have picked winners and guessed the models.
