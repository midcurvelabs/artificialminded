---
id: ub-mode
title: Give Claude Code Uncle Bob's coding discipline
summary: ub-mode is a free skill from Robert C. Martin: failing test first, smallest change, then clean up. One file.
dm_word: BOB
added: 2026-10-30
checked: 2026-12-15
---

ub-mode is a free skill from Robert C. Martin (Uncle Bob, author of Clean Code). It makes your agent write the failing test first, make the smallest change, then clean up. It is one file, on GitHub.

### ub-mode: test-first, small-change engineering

Every change your agent makes follows one order: first make it work, then make it right, then follow practice. Make it work means the failing test comes first and the smallest change that passes. Make it right throws out any test that would still pass if every function returned nothing, and asks for real measurements. Practice means a log of every action and small commits that say why.

[github.com/unclebob/ub-mode](https://github.com/unclebob/ub-mode) by unclebob. MIT licence (checked 15 Dec 2026). About 9,500 stars.

Save SKILL.md from the repo at this path

```bash
~/.claude/skills/ub-mode/SKILL.md
```

Then ask Claude

```prompt
/ub-mode Add a discount code field to checkout. Show me the failing test first.
```

A fuller version, the one from the senior dev skills guide

```prompt
/ub-mode Add input validation to the signup function. Write the failing test first, make the smallest edit, and throw out any test that would still pass if every function returned nothing.
```

- The README gives the install as a file copy, not a command: copy SKILL.md into your skills folder as `ub-mode/SKILL.md`. The same README also lists the Cursor and Grok skill folders.
- When I first wrote this guide (30 Oct 2026) the repo had no license file. On 15 Dec 2026 GitHub lists it as MIT.
- The skill's last step says to push to the main line at the end. If you do not want that, tell the agent up front.
- The CRAP, duplication and mutation gates need the three measuring tools below.

### crapper, dryer, mutator: optional measuring tools from the same author

ub-mode tells the agent to keep every function under CRAP 10 (complexity times missing test coverage), remove duplication at 0.8 similarity or above, and run mutation testing so the tests prove they catch bugs. Those numbers come from these three tools. Without them the skill still gives the agent the rules, but the measured checks cannot run.

- [crapper](https://github.com/unclebob/crapper): CRAP score. 0BSD licence. About 280 stars (checked 15 Dec 2026).
- [dryer](https://github.com/unclebob/dryer): duplication. 0BSD licence. About 110 stars (checked 15 Dec 2026).
- [mutator](https://github.com/unclebob/mutator): mutation testing. 0BSD licence. About 150 stars (checked 15 Dec 2026).

All three are public on GitHub, written in Python, and cover Clojure, Java, Go, TypeScript, Rust and Python. Each repo's README explains how to run it. mutator expects crapper checked out next to it, per its README.

### Use it well

- Start on a small change so you can see the order: failing test, smallest edit, then cleanup.
- Let it throw tests out. A test that would pass even if every function returned nothing proves nothing.
- Expect small commits. The skill says each one states why, what changed and how it was proven.
- Install the measuring tools if you want numbers, not just rules.
- Say up front if you do not want it to push at the end.

### Sources

Checked 30 Oct 2026, and the repo links, licences and star counts again on 15 Dec 2026.

- [ub-mode repo and README](https://github.com/unclebob/ub-mode)
- [SKILL.md (the rules)](https://github.com/unclebob/ub-mode/blob/master/SKILL.md)
- [crapper](https://github.com/unclebob/crapper)
- [dryer](https://github.com/unclebob/dryer)
- [mutator](https://github.com/unclebob/mutator)
