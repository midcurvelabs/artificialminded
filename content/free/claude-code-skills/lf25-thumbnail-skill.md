---
id: lf25-thumbnail-skill
title: Build your own Claude Code thumbnail skill: real face, five layouts, tested in a feed before you post
summary: The prompt from my LF25 video, plus my skill as a download: the same order of steps, with the personal parts taken out.
lf: 25
related: claude-code-vs-codex, lf11-content-os-tour
added: 2026-12-18
checked: 2026-12-18
---

In May I showed a Claude Code skill that makes thumbnails. The new version works in a fixed order: read the niche, collect real proof, build five layouts as code, wait for my pick, finish the picture with an image model, check it next to real videos in a feed, then pair it with the title. You do not need my files. You need the order and three rules.

The three rules: the face and the proofs are real files, never invent a number, and the thumbnail text is one to three words and never repeats the title.

### The prompt

Paste it into Claude Code in a folder with your own videos or footage. It reads your last three videos and builds the first version of the skill.

```prompt
Read my last three YouTube videos and their thumbnails. Make a skill called thumbnail that works in this order: read the niche, collect real frames of my face and a real screen for proof, build five layouts as code at 1280x720, show them to me and wait for my pick, then finish the picture with an image model from those real files only. Never invent numbers. The text on the thumbnail is one to three words and never repeats the title.
```

### Or take the skill

The same skill with everything personal taken out. It is one file, [SKILL.md](/downloads/lf25-thumbnail-skill/SKILL.md). Put it in your Claude Code skills folder and type `/thumbnail`:

```bash
mkdir -p ~/.claude/skills/thumbnail
curl -o ~/.claude/skills/thumbnail/SKILL.md https://www.artificialminded.com/downloads/lf25-thumbnail-skill/SKILL.md
```

Read it before you run it. It is plain text, and it only makes files on your machine.

### What it does

1. **Reads the niche.** It saves your last three thumbnails and a handful of winners in your niche, and writes down what it can see in them.
2. **Collects real proof.** Frames of your face from your own footage, a real screenshot of what the video is about, and official logo files. If one is missing it asks you.
3. **Builds five layouts as code** at 1280x720, with a phone-size row, and stops. Nothing is spent on an image model before you pick.
4. **Finishes the picked layouts** with the image model you have, Codex or any other, from those real files only. Five checks follow: your face, the screen, the logo, the spelling, and no invented number.
5. **Checks it in a feed.** It puts the thumbnail in a simple mock-up of a YouTube feed, next to real videos from your niche, at desktop and phone size. This shows how it looks next to others. It does not predict views.
6. **Pairs it with a title.** Several title options, checked so no word of the thumbnail text repeats in the title.

You decide at the layout and at the final pick. The skill never uploads anything.

### Keep reading

Codex as the image model: the [Claude Code against Codex race](/free/claude-code-skills#claude-code-vs-codex). Where I keep every pick and decision: the [Content OS tour](/free/ai-agents-that-run-the-work#lf11-content-os-tour).
