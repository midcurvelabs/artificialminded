---
id: faceless-unslop-anything
title: Find what makes your app look generated, with Unslop Anything
summary: A free skill that scores one screen out of 24, points at file and line, and edits only when you ask.
dm_word: SKILLS
added: 2026-12-26
checked: 2026-12-26
---

Unslop Anything is a skill that reviews the screens of your app, web or mobile, and fixes them when you ask.

[github.com/erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) by Erkam Yaman. MIT licence.

### Install

With Node 18 or later

```bash
npx unslop-anything
```

It installs for the coding agents it finds on your machine. For Codex alone, run `npx unslop-anything --agent codex`.

### Review one screen first

In Claude Code type `/unslop-anything review the home screen`. In Codex type `$unslop-anything review the home screen`. Use your own screen name. Review gives a score out of 24 with the file and line for each finding, and leaves your code alone.

### Then treat it

Save or commit your work, then run the same command with `treat` in place of `review`. This step edits files. Read the diff and test the screen again.

A good screen to start with is one where someone can get stuck

```prompt
Review the [screen name] screen. What happens when its data fails to load? Show me the file and line, what the user sees, and what they can do next. Tell me which parts you tested. Leave the code unchanged.
```

The project's own run on an open source quiz app, with [the report and the diff](https://github.com/erkamyaman/unslop-anything/tree/main/docs/examples/quizhub), found an empty dropdown and a dead button when the list failed to load.

### What it costs

The skill is free. Your agent still uses your plan or credits.
