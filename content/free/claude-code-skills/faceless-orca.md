---
id: faceless-orca
title: Run Claude Code and Codex side by side in Orca
summary: A free app that gives each agent its own copy of your repo, so two can work at once without sharing files.
dm_word: SKILLS
added: 2026-12-26
checked: 2026-12-26
---

Orca is a desktop app for running several coding agents on one project, each in its own Git worktree. You bring your own Claude Code and Codex.

[github.com/stablyai/orca](https://github.com/stablyai/orca) by Lovecast Inc. MIT licence. [Download](https://orca.dev/download) for macOS, Windows or Linux.

### Two tasks, two worktrees

1. Open a small Git project in Orca. Start a worktree from your main branch, name the task, pick Claude Code and click **Create worktree**.
2. Start a second one from the same branch and pick Codex.
3. Give them tasks that touch different files, and ask each for a diff before it commits.

A new [worktree](https://orca.dev/docs/model/worktrees) is a clean checkout. Dependencies, caches and local secrets that Git ignores are not there until you recreate or share them.

### Send one note on one line

In the [diff viewer](https://orca.dev/docs/review/annotate-ai-diff), hover over the line you want changed, click **+**, write the note, then **Send to agent** and choose the session that owns the file.

### Two extras, both early

- One agent can split work between others with [orchestration](https://orca.dev/docs/cli/orchestration). It is experimental, and its panel and switch were listed as temporarily unavailable when this was checked.
- You can reply from your phone with the [mobile app](https://orca.dev/docs/mobile), which is in beta. The computer has to stay reachable. Pairing gives that phone lasting access, so keep the code private and revoke phones you no longer use.

### What it costs

Orca is free. Every agent you run counts against your own plan limits, and two at once use them faster.
