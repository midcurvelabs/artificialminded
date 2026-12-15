---
id: opus-vs-sonnet-cost
title: Opus or Sonnet: check what your runs cost
summary: Run the same job on both models, then let a free tool price each session so you see what the extra money bought.
dm_word: SKILLS
added: 2026-12-15
checked: 2026-12-15
---

How to run the same job on both models and see what the extra money bought. Same habit tracker prompt as the [Claude Code vs Codex race](#claude-code-vs-codex), once on Opus 5.5 and once on Sonnet 5.5, both in Claude Code, each in its own empty folder. Then a free tool reads your local Claude Code logs and prices every session at API rates. On a subscription that is not what you pay, but it shows how much of your plan each model burns on the same job.

Switch model mid-session (type it in Claude Code)

```bash
/model
```

The prompt (same as the race)

```prompt
Build a habit tracker web app in this folder. I can add habits, tick them off each day, and see my current streak and best streak. Streaks must survive a page reload. Make it look good on a phone. Do it in one go, don't ask me questions, and tell me how to open it when you're done.
```

See the cost and the model of each session (terminal)

```bash
npx ccusage@latest claude session
```

Or your whole month

```bash
npx ccusage@latest claude monthly
```

- [ccusage](https://github.com/ccusage/ccusage) is free and open source (MIT, about 19,900 stars, checked 15 Dec 2026). It reads the logs Claude Code keeps on your machine, and the dollars are API list prices, not your bill. It sends a small anonymous usage ping at most once a day, never your logs: turn it off with `npx ccusage@latest telemetry disable`.
- A rule worth testing: Sonnet builds, and you switch to Opus only when Sonnet gets stuck on the same problem twice. Try it on your own work before you adopt it.
- One run per model is one sample. Run the pair again on a real task from your own project.
- Pay by API key? `/cost` inside Claude Code shows the current session's cost too.

Links

- [ccusage on GitHub](https://github.com/ccusage/ccusage)
- [Claude Code docs: managing costs](https://code.claude.com/docs/en/costs)
