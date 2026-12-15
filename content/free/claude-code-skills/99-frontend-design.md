---
id: 99-frontend-design
title: Anthropic wrote down what AI websites look like
summary: The frontend-design skill lists five default AI looks, then makes Claude plan the design before it writes code.
short: 99
dm_word: FRONTEND
added: 2026-11-03
checked: 2026-12-15
start_here: true
---

The list sits inside frontend-design, a free skill from Anthropic's own skills repo. It tells Claude which looks have become defaults, then makes it plan the design before it writes any code.

### Install it

With the skills CLI

```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
```

Or as a Claude Code plugin (it ships in example-skills)

```bash
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
```

Read the skill itself: [SKILL.md on GitHub](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md). Free, Apache 2.0 licence (the frontend-design folder carries its own Apache 2.0 `LICENSE.txt`, checked 15 Dec 2026). The skill lives in [anthropics/skills](https://github.com/anthropics/skills) by Anthropic, which has about 208,000 stars (checked 15 Dec 2026).

### The five looks it calls defaults

1. **Warm cream with a terracotta accent.** A cream page, a big serif headline and a clay orange accent. That orange is close to Claude's own interface color, so on your brief it reads as a tell.
2. **Near black with one acid green.** A dark page with a single bright green or vermilion accent.
3. **The broadsheet.** Hairline rules, square corners and dense newspaper columns.
4. **The SaaS card kit.** Identical rounded cards, one radius on everything, the same soft gray shadow under each, and gradient washes as decoration.
5. **Template chrome.** All caps labels over every heading, meta text split by middle dots, monospace for small labels, and an arrow on every button.

None of these is banned. If your brief asks for one of them, the brief wins. The skill only stops Claude from picking them when you left the choice open.

### What Claude does with it

- Plans first: four to six named colors, the typefaces and their roles, and a wireframe of the layout.
- Checks that plan against your brief and revises anything that reads like the default it would make for any similar page.
- Builds, then critiques its own work, with screenshots where the setup allows.

One rule sums it up: "Spend your boldness in one place."

### Starter prompt

```prompt
Use the frontend-design skill to redesign the landing page for <my product>. Show me your design plan (colors, type, layout wireframe) and how you checked it against the five default looks before you write any code.
```

- Give it a real brief: what the product is, who it is for and the one thing a visitor should do.
- It is guidance for Claude, not a checker. Look at the page yourself before you ship it.

### Sources

- [frontend-design in anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design), first checked 3 Nov 2026, link re-checked 15 Dec 2026.
