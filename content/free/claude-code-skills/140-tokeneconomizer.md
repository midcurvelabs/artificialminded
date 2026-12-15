---
id: 140-tokeneconomizer
title: Microsoft Research's free plugin that makes your coding agent cheaper to run
summary: TokenEconomizer stops loading tools you never use and nudges a stuck turn. Free, MIT, for Claude Code and Codex.
short: 140
dm_word: SKILLS
added: 2026-12-15
checked: 2026-12-15
---

Microsoft Research and UC Berkeley built a free plugin that makes a coding agent cheaper to run in the repos you work in often. It learns from the sessions your agent already ran there and uses that to cut waste in the next ones. It has three parts:

- **Tool pruning.** Every loaded tool is sent with every request. A tool that goes unused for 10 prompts across at least 2 sessions (or over 5 sessions) is left out of the next sessions. One command brings it back. On by default.
- **Loop guard.** When a turn keeps hitting the same failure, a judge checks whether it is stuck and the agent gets one redirect. If it is still stuck, you get a line telling you how to stop it. The plugin never stops a turn itself. On by default.
- **Micro-skills.** It remembers repo facts, like a build step that has to run first, and states a fact at the start of a session once 3 sessions have confirmed it. Off by default.

[github.com/microsoft/TokenEconomizer](https://github.com/microsoft/TokenEconomizer) by Microsoft Research and UC Berkeley. MIT licence. About 9,300 stars (checked 15 Dec 2026). It needs Python 3.10 or newer.

Install in Claude Code (run in the folder where you want to keep the clone, and leave the clone there)

```bash
git clone https://github.com/microsoft/TokenEconomizer.git
claude plugin marketplace add "$PWD/TokenEconomizer"
claude plugin install tokeneconomizer@tokeneconomizer
```

Then start `claude` in one of your repos, choose "Yes, I trust this folder", and check it works

```bash
/tokeneconomizer:status
```

Once per machine, and again after Claude Code updates

```bash
/tokeneconomizer:toolprune refresh-catalog
```

Or in Codex

```bash
git clone https://github.com/microsoft/TokenEconomizer.git
codex plugin marketplace add "$PWD/TokenEconomizer"
codex plugin add tokeneconomizer@tokeneconomizer
```

In Codex, trust the folder, choose "Trust all and continue" at "Hooks need review", quit and start `codex` again, then check with `$tokeneconomizer:status`.

Turn on micro-skills (optional)

```bash
/tokeneconomizer:config set microskills=on
```

Give back the tools it left out

```bash
/tokeneconomizer:toolprune restore
```

Then ask your agent (a starter prompt)

```prompt
Run /tokeneconomizer:status in this repo. In plain words, tell me what TokenEconomizer has learned here, which tools it left out, and what my sessions have cost so far.
```

- Free. The code is MIT and the plugin needs no API key of its own.
- The 18.4 to 30.9% lower mean cost is Microsoft's benchmark, not my test: 277 SWE-Bench tasks from six repositories, five agent and model combinations, and every model call the plugin made is counted in that cost.
- In the blog's example run, the agent received 23 tool descriptions on every turn and 16 were never called. That is Microsoft's test agent, not a count of your setup.
- It pays off in repos you work in often. It learns from your own sessions, so the first sessions in a new repo save nothing.
- Its own model calls (the judge, and the micro-skills proposer when it is on) run through your agent, on your plan.
- What it learns stays on your machine, in `~/.tokeneconomizer`.
- Besides Claude Code and Codex it supports the GitHub Copilot CLI and Pi, plus several experimental agents. See the README for each install.

Links (checked 15 Dec 2026)

- [README: install, settings and commands](https://github.com/microsoft/TokenEconomizer)
- [Microsoft Research blog post, 16 November 2026](https://www.microsoft.com/en-us/research/blog/tokeneconomizer-learning-from-experience-to-make-ai-coding-agents-more-efficient/)
