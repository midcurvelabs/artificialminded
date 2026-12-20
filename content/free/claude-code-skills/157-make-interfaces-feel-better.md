---
id: 157-make-interfaces-feel-better
title: Fix the small details that make your vibe-coded app feel off
summary: Make Interfaces Feel Better is Jakub Krehel's free skill for corners, shadows, numbers and motion in the app your agent built.
short: 157
dm_word: SKILLS
added: 2026-12-20
checked: 2026-12-20
---

Make Interfaces Feel Better is a free agent skill by design engineer Jakub Krehel for the small details that make an interface feel right. You tell your agent to make it feel better, and it works through those details in your code. It uses the project's existing styling system, so it does not swap your styling out for its own.

The README gives three examples. A Save changes button becomes Saving and should stay wide enough for both labels so Cancel stays put. Two corners that share a 10px inset get a 26px outer radius and a 16px inner radius. A play triangle looks left of center, so you move the glyph toward its point and leave the hit area alone. The skill also covers interactions, motion, typography, icons and performance.

[github.com/jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) by Jakub Krehel. MIT licence. About 4,700 stars (checked 20 Dec 2026).

Install (run it in your project folder)

```bash
npx skills add jakubkrehel/make-interfaces-feel-better
```

Then ask your agent. These are the README's own example prompts

```prompt
Use make-interfaces-feel-better to fix this dropdown. It feels disconnected from its trigger when it opens above the button.
```

```prompt
Give the file picker a full polish review. Try long filenames, keyboard navigation and reduced motion.
```

A quicker version for one flow

```prompt
Quick review of the save flow. Check what happens when I submit twice or the request fails.
```

- Free and MIT licensed. You need a coding agent such as Claude Code, Codex or Cursor, and Claude Code needs a paid Claude plan or an API key.
- The README describes two review modes. A quick review follows the primary path and reports up to five high or medium severity findings. A full review is the default and reports up to 15 findings across the scope you name.
- It is an opinionated skill. Read the diff and keep only the changes you agree with.
- The short showed a before and after on a plain CSS copy of a real page. Which fixes show up depends on your app, so ask for a review and check each change instead of expecting every rule to apply.
- The author also has related tools: Outtrue (catches interface issues in your linter) and a set of other skills. The README says this skill works on its own.

Links (checked 20 Dec 2026)

- [README: install, what it looks for, example prompts](https://github.com/jakubkrehel/make-interfaces-feel-better)
- [interfaces.dev](https://interfaces.dev/skills)
