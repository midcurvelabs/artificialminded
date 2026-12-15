---
id: unslop
title: Make your vibecoded app stop looking AI-built
summary: unslop audits your screen for the usual AI tells, proposes a direction, then fixes it pass by pass.
dm_word: UNSLOP
added: 2026-10-30
checked: 2026-12-15
---

unslop is a free Claude skill. It audits your screen for the usual AI tells, proposes a design direction from your product, then fixes the screen pass by pass. Install is two commands.

### unslop: turns vibecoded, AI-looking UI into a designed interface

It lists every sign of slop first (purple gradients, glows, emoji labels, shouty copy, uneven spacing) and where each one lives. Then it sets a direction from your product and shows it to you before it edits anything. After that it fixes the screen in nine passes: spacing, color, icons, copy, type, layout, details, visuals and motion.

[github.com/heydamir/unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (heydamir). CC BY 4.0 licence. About 30,400 stars (checked 15 Dec 2026).

Install for Claude Code

```bash
git clone https://github.com/heydamir/unslop
mkdir -p ~/.claude/skills && cp -r unslop/skills/unslop ~/.claude/skills/
```

Then ask Claude

```prompt
/unslop this dashboard
```

- Free on GitHub under CC BY 4.0. If you copy or share the skill files, credit the author, Damir Sokolovsky, and link back to the repo.
- For one project only, copy the skill into `.claude/skills/` inside that project instead of your home folder.
- It also works on a live site: give it a link, for example the hero of a page.
- Hero images are optional. It can use image services such as fal, Replicate, OpenAI images or Higgsfield, which are paid, and it shows the prompt and asks before every paid generation. Dashboards and apps rarely need one.
- The optional story video (square, under 10 seconds, ready to post) needs Playwright and ffmpeg.
- The README also promotes a paid done-for-you design service. That is separate and you do not need it.

### Use it well

- Run it on one screen first, not the whole app.
- Read the audit and the direction before you say go. It waits for you, and changing direction later means redoing everything.
- Tell it who the app is for. The direction comes from your product, so a vague brief gets a vague look.
- If the screen is already good, it says so and suggests small refinements. Take those and stop.
- Check the diff before you commit. Features, content and the order of sections should stay the same.

### Starter prompt

```prompt
/unslop my landing page. Show me the audit and your direction before you edit anything.
```

### Sources

Checked 30 Oct 2026, and the repo link, licence and star count again on 15 Dec 2026.

- [unslop repo (README, license, skill files)](https://github.com/heydamir/unslop)
- [SKILL.md](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md)
- [Example vibecoded screens to try it on](https://github.com/heydamir/unslop/tree/main/examples)
