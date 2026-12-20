---
id: 156-five-design-skills-one-prompt
title: Run five free design skills from one prompt on the same landing page
summary: Anthropic's frontend-design, Impeccable, UI UX Pro Max, Taste Skill and Hallmark, installs and a one-prompt test you can repeat.
short: 156
dm_word: SKILLS
added: 2026-12-20
checked: 2026-12-20
---

Claude Code built the same landing page five times, each with a different free design skill, from one prompt and the same blank app. This section gives you the five installs and a prompt to run the same test on your own page. It does not rank them. Run them and judge the pages yourself.

Each skill works differently. Anthropic's frontend-design plans colors, type and layout before any code, and lists the looks AI sites fall into, starting with a cream background and a serif headline. Impeccable adds commands like bolder and critique, plus a rule-based slop detector. UI UX Pro Max generates a design system: palette, fonts and a checklist. Taste Skill deals a palette, fonts and a hero layout, then checks the page in a browser. Hallmark, from Together AI, draws 3 themes from 50 and lints the page for AI tells.

Sources (licences read on each repo page, 20 Dec 2026)

- [github.com/anthropics/skills](https://github.com/anthropics/skills) by Anthropic. The frontend-design skill's own LICENSE.txt is Apache 2.0.
- [github.com/pbakaus/impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus. Apache-2.0 licence.
- [github.com/nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by nextlevelbuilder. MIT licence.
- [github.com/Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx. MIT licence.
- [github.com/Nutlope/hallmark](https://github.com/Nutlope/hallmark) by Together AI (Nutlope on GitHub). MIT licence.

### Install one at a time

Anthropic's frontend-design (Claude Code plugin, part of the `example-skills` set)

```bash
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
```

Impeccable (then reload your tool and run `/impeccable init` once per project)

```bash
npx impeccable install
```

UI UX Pro Max (Claude Code plugin)

```bash
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

Taste Skill (run it in your project and choose your agent)

```bash
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
```

Hallmark (`-g` installs for every project, leave it off to install into the current one)

```bash
npx skills add nutlope/hallmark -g
```

### The test

Make five copies of one small blank app, install one skill in each copy, and give every copy the same prompt. A starter prompt (swap in your own product):

```prompt
Build a landing page for [your product] in this app. Use the design skill that is installed here. Before you write code, tell me which skill you are using and the plan you are following. Then build the page and open it in the browser.
```

Then ask each skill for its own check, so you can see what it catches

```prompt
Review the landing page you just built using this skill's own review or lint step. List what it flagged and what you changed.
```

- All five are free. Claude Code is not: it needs a paid Claude plan or an API key.
- Taste Skill needs Node 22 or newer and Chrome, Edge or Chromium for its browser check. Hallmark needs Node 18 or newer, and its browser checks also need `npm i -g puppeteer-core` and Chrome. Without them its static checks still run.
- Impeccable's README now says its detector has 63 rules. The short said 62, which was the count when it was filmed.
- UI UX Pro Max needs Python 3 for its search script. Its README also describes a paid Premium version, so check what is in the free repo before you rely on a feature.
- A skill's own claims, such as "ends AI slop", are the authors' claims, not tested results here. This page makes no ranking and no verdict on which skill is best.
- Install one skill at a time and read the diff. Several design skills in the same project can pull in different directions.

Links (checked 20 Dec 2026)

- [Anthropic skills repository](https://github.com/anthropics/skills)
- [Impeccable](https://github.com/pbakaus/impeccable)
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [Taste Skill](https://github.com/Leonxlnx/taste-skill)
- [Hallmark](https://github.com/Nutlope/hallmark)
