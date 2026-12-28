---
id: lf39-editing-styles
title: Edit one clip 8 ways with Claude Code
summary: Try Kallaway, statue, paper documentary, terminal, blueprint, comic book, risograph and 3D on your own clip. Get all 8 skills.
lf: 39
upload_sha256: 539937c479887094e61f612b30838de84a666bb10e803b98e72f569209ae19eb
added: 2026-12-26
checked: 2026-12-26
related: lf09-claude-edit-system, 104-claude-code-edit-7-steps, 97-12-motion-libraries
video: GRgnG8bzdm8
video_title: I Taught Claude the 3 Most Addictive Editing Styles
---

### Try it on your own clip

Each folder contains one `SKILL.md`. It tells Claude how to frame the speaker, time the motion and check the edit. The ZIP contains the instructions and a README. You supply the footage. Claude needs access to tools for transcription, cutouts and rendering.

1. Unzip the download. On a Mac, run the command below in Terminal.
2. In Finder press **Command + Shift + G**, enter `~/.claude/skills` and copy in the individual style folders you want. Keep each `SKILL.md` in its folder. Back up any existing skill with the same name.
3. Put a copy of your clip in a fresh folder as `clip.mp4`. Open Claude Code there. If you have a word-level transcript, save it as `transcript.json`. Otherwise, ask Claude to make one first with a local transcription tool.

```bash
mkdir -p ~/.claude/skills
```

Select **Copy prompt** under a preview and paste it into Claude Code. To compare styles, use a fresh folder and session for each one. Keep the same clip and transcript.

### The prompt I used for the first three

In my project the files were in a `source` folder. Each session got one style page and the same request.

```prompt
Edit this raw clip in the style of the skill. The clip is source/raw-clip.mp4 and the words with their times are in source/transcript.json. Follow the skill page step by step.
```

**Check the closest frame.** My first Kallaway edit put me in a floating box. Claude followed my instructions perfectly. I’d written the wrong instructions. After measuring 15 reels, I changed the margins and let the top of my head break the frame. If you give the same feedback twice, put it in your skill.

Kallaway popularized the first look. [Joseph’s breakdown](https://www.youtube.com/watch?v=TxiP5B4TzTU) helped me work out the framing and pace. [Jad M.H’s video](https://www.youtube.com/watch?v=oEu-pVEZcX4) inspired the experiment. I wrote these skills independently.
