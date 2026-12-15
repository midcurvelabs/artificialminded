---
id: claude-code-vs-codex
title: Race Claude Code against Codex on your own machine
summary: The exact prompt from my test, and how to run the same race yourself with a scorecard.
dm_word: SKILLS
added: 2026-12-15
checked: 2026-12-15
---

The exact prompt from my test, and how to run the same race on your machine. Same prompt, same laptop, both tools on their default settings, each in its own empty folder. The job is small enough to finish in one go and big enough to break: a habit tracker that has to save your streaks through a page reload. Time each run and check the result yourself before you call a winner.

The prompt (paste it exactly, into both)

```prompt
Build a habit tracker web app in this folder. I can add habits, tick them off each day, and see my current streak and best streak. Streaks must survive a page reload. Make it look good on a phone. Do it in one go, don't ask me questions, and tell me how to open it when you're done.
```

Two empty folders, one per tool

```bash
mkdir -p race/claude race/codex
```

Run 1: Claude Code (in race/claude)

```bash
cd race/claude && claude
```

Run 2: Codex (in race/codex)

```bash
cd race/codex && codex
```

Your scorecard (copy it into a note)

```text
Tool:
Minutes from prompt to "done":
Opened on the first try? (yes / no)
Added 2 habits, ticked one, reloaded. Streak still there? (yes / no)
Looks right on a phone? (yes / no)
Questions it asked anyway:
One thing it did better than the other:
```

What each run cost at API prices (reads both tools' local logs)

```bash
npx ccusage@latest session
```

- One run is one sample. The same tool can do better or worse on a second try, so run each twice if you can before you switch.
- Both need a paid account: Claude Code needs a Claude plan or an API key, Codex needs a ChatGPT plan or an OpenAI API key.
- Install them with npm if you don't have them: `npm install -g @anthropic-ai/claude-code` and `npm install -g @openai/codex`.
- Use a fresh folder for every run, so neither tool reads the other one's code.
- [ccusage](https://github.com/ccusage/ccusage) is free (MIT licence, about 19,900 stars, checked 15 Dec 2026).
