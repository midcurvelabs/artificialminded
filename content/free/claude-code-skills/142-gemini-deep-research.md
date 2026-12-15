---
id: 142-gemini-deep-research
title: The Gemini team's free skill that turns your coding agent into a researcher
summary: Deep research splits one big question into angles, runs subagent searches and returns one cited report.
short: 142
dm_word: SKILLS
added: 2026-12-09
checked: 2026-12-15
---

The Gemini team's free skill that turns your coding agent into a researcher. You ask one big question. The skill splits it into 3 to 5 angles, and subagents run 8 to 12 searches each, checking primary sources instead of search snippets. You get one report with clickable citations, a two sentence summary on top, and an Unresolved section when sources conflict or data is missing.

[github.com/google-gemini/demolab](https://github.com/google-gemini/demolab) by google-gemini. Apache-2.0 licence. About 7,800 stars (checked 15 Dec 2026).

Install in Claude Code, step 1

```bash
/plugin marketplace add google-gemini/demolab
```

Install in Claude Code, step 2

```bash
/plugin install demolab@demolab
```

Or only this skill, with the skills CLI

```bash
npx skills add google-gemini/demolab --skill deep-research
```

Or in Codex

```bash
codex plugin marketplace add https://github.com/google-gemini/demolab
codex plugin add demolab@demolab
```

Or in Cursor

```bash
/add-plugin google-gemini/demolab
```

Then ask your agent (a starter prompt, swap in your own question)

```prompt
Use the deep-research skill. Compare 3 free AI video editors for a Mac: what each one does best, what it costs after the free tier, and what people complain about. Cite primary sources and list what you could not confirm.
```

- Free. The code is Apache-2.0.
- The "more than 90%" figure is Google's own blind test with Gemini 4 models, not an independent test.
- It is tuned for Gemini 4, so other agents may need small tweaks.
- It is not an officially supported Google product.
- The searches run on your own plan, and a big question can run many searches, so start with a narrow one.
- The plugin installs the whole DemoLab set (it also has a frontend design skill and a parallax skill). Use the skills CLI line to install only deep-research.

Links (checked 15 Dec 2026)

- [README: install and the 90% claim](https://github.com/google-gemini/demolab)
- [deep-research SKILL.md](https://github.com/google-gemini/demolab/blob/main/skills/deep-research/SKILL.md)
- [Phil Schmid's launch post, 27 November 2026](https://x.com/_philschmid/status/2126312943520243885)
