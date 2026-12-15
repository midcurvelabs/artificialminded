---
id: designer-skills
title: 3 free skills that make Claude design like a designer
summary: taste-skill, dimensional-drawing and ai-design-skills give Claude art direction, a spec sheet eye and a landing page playbook.
dm_word: DESIGN
added: 2026-10-30
checked: 2026-10-30
---

Claude can build any page, but out of the box it has no taste. These three free skills give it art direction, a spec sheet eye, and a proper landing page playbook. The repo links, licences and star counts below were re-checked on 15 Dec 2026. The descriptions are from my 30 Oct 2026 read of each README, and taste-skill's README has changed since then (it now describes a palette and type pairing deal and browser checks at four widths), so read it before you start.

### 1. taste-skill: makes Claude design a page instead of assembling the average landing page

A build starts from a study of 247 curated sites. A script deals three of 20 researched design directions and the agent picks one. Then it builds with real, credited pictures, checks its own page in a real browser at three widths, fails it on slop, and fixes the top three problems for up to three rounds.

[github.com/Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx. MIT licence. About 129,500 stars (checked 15 Dec 2026).

Install

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

Or as a Claude Code plugin

```bash
/plugin marketplace add Leonxlnx/taste-skill
/plugin install taste-skill@taste-skill
```

Then ask Claude

```prompt
Use design-taste-frontend to build a landing page for a small coffee subscription. Pick a design direction, check the page in the browser, and fix the top three problems.
```

- Free, MIT licence. Needs no API keys.
- Needs Node 22+ and Chrome, Edge or Chromium installed.
- A full page build takes roughly 30 to 45 minutes and a few hundred thousand tokens, per its README. It is not instant.

### 2. dimensional-drawing: turns a UI component into a one-page technical drawing

Point it at a component and it draws a spec sheet in the style of Apple's dimensional drawings: paddings, gaps, corner radii, exploded layers and how the component sits in the viewport. Copy is left out on purpose, so the drawing stays true when the text changes. A companion motion skill animates the finished sheet into about a 10 second film.

[github.com/enesozturk/dimensional-drawing](https://github.com/enesozturk/dimensional-drawing) by enesozturk. MIT licence. About 2,400 stars (checked 15 Dec 2026).

Install for Claude Code

```bash
git clone https://github.com/enesozturk/dimensional-drawing
cp -r dimensional-drawing/skills/* ~/.claude/skills/
```

Or with the skills CLI

```bash
npx skills add enesozturk/dimensional-drawing
```

Then ask Claude

```prompt
Make a dimensional drawing of the Card component in src/components/Card.tsx
```

- Free, MIT licence.
- The motion skill is tuned for Claude's Motion artifact, where you export an MP4. A headless renderer exists but needs Node 18+ and ffmpeg.

### 3. ai-design-skills: a landing page skill that asks questions before it writes code

Its landing-page-design skill starts with an intake: the one action you want, what the visitor gets, who it is for and their objections. Only then does it plan the page structure, write the conversion copy and apply a full visual system for type, spacing, radius and motion. It works in Claude Code, Cursor, Codex, Windsurf and anything that reads a markdown rules file.

[github.com/elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) by elayadesign. MIT licence. About 17,600 stars (checked 15 Dec 2026).

Install just the landing page skill

```bash
npx skills add elayadesign/ai-design-skills --skill landing-page-design
```

Then ask Claude

```prompt
Build a landing page for my app. Ask me your intake questions first, all in one batch.
```

- Free, MIT licence. Needs Node.js for the skills CLI.
- Right now the repo has one skill, landing-page-design. More are promised.
- It credits taste-skill for some of its content realism and motion ideas.

### Use it well

- Give the agent a real brief: who it is for and the one action you want.
- Make it check the page in a browser before you look at it.
- Plan for time: a full taste-skill build is closer to 30 to 45 minutes than 3.
- Keep spec sheets from dimensional-drawing next to your components so the next build matches.
- Edit the values at the bottom of a skill (fonts, colors, spacing) to make it yours.

### Starter prompt

```prompt
Build a landing page for <my product>. Ask me the landing-page-design intake questions first. Use design-taste-frontend for the art direction and check the page in a browser before you show me.
```

### Sources

Checked 30 Oct 2026.

- [taste-skill on GitHub](https://github.com/Leonxlnx/taste-skill)
- [dimensional-drawing on GitHub](https://github.com/enesozturk/dimensional-drawing)
- [ai-design-skills on GitHub](https://github.com/elayadesign/ai-design-skills)
