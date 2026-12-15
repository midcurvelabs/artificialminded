---
id: 96-three-senior-dev-skills
title: 3 free skills that make Claude code like a senior dev
summary: ponytail, ub-mode and claude-mem push Claude Code to write less code, prove it works and remember why.
short: 96
dm_word: SKILLS
added: 2026-10-30
checked: 2026-12-15
start_here: true
---

A senior dev writes less code, proves it works, and remembers why things were built the way they were. These are three free tools that push Claude Code toward each of those. Install one, or all three.

### 1. ponytail: makes Claude write only what the task needs

Before it writes code, the skill makes Claude check what already exists: your own components, the standard library, a native platform feature. Its README demo asks for a date picker. Without the skill the agent writes 335 lines. With it, Claude reuses the repo's Input component and the browser's built-in date picker in about 10 lines. It does not cut validation, error handling, security or accessibility.

[github.com/DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) by DietrichGebert. MIT licence. About 213,600 stars (checked 15 Dec 2026).

Install, step 1 (Claude Code)

```bash
/plugin marketplace add DietrichGebert/ponytail
```

Install, step 2

```bash
/plugin install ponytail@ponytail
```

Then ask Claude

```prompt
Add a date picker to the frontend.
```

- Free, MIT licence.
- The benchmark numbers (53% less code, 45% fewer tokens, 39 tasks, 5 runs each) are the project's own claims, not an independent test.
- Its README says to install only from DietrichGebert/ponytail on GitHub or @dietrichgebert/ponytail on npm.
- Extra commands: `/ponytail-review` reviews your diff, `/ponytail-audit` checks the whole repo.

### 2. ub-mode: make it work, then make it right, test first

Uncle Bob's skill makes Claude write the failing test first and make the smallest edit. It also has a rule I like: if a test would still pass when every function returned nothing, throw it out. The deeper quality gates (CRAP score under 10, duplication, mutation testing) use Uncle Bob's separate tools. The full install steps, the warnings and the three measuring tools are in the [ub-mode section](#ub-mode) further down.

[github.com/unclebob/ub-mode](https://github.com/unclebob/ub-mode) by unclebob. MIT licence (checked 15 Dec 2026). About 9,500 stars.

### 3. claude-mem: gives Claude Code a memory that survives the session

Claude Code forgets everything when a session ends. claude-mem records what the agent did, compresses it, and feeds the relevant parts back into your next session. Open a new session and Claude already knows what you decided yesterday. It stores in a local SQLite database, and you can wrap anything sensitive in private tags so it is not stored. The install commands, the sign-in prompt to skip and the privacy notes are in the [claude-mem section](#claude-mem) further down.

[github.com/thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) by thedotmack. Apache-2.0 licence. About 123,000 stars (checked 15 Dec 2026).

### Use it well

- Install one tool at a time so you can see what each one changes.
- Try ponytail on a small task first and read the diff, not just the summary.
- Treat the benchmark numbers as the authors' claims and check against your own repo.
- Read a skill's SKILL.md before you rely on it. They are short.
- Keep secrets out of memory: use claude-mem's private tags.

### Starter prompt

```prompt
Add input validation to the signup form in this repo. Reuse what already exists before writing anything new. Write the failing test first, make the smallest edit, and tell me what you skipped or did not check.
```

### Sources

Checked 30 Oct 2026, and the repo links, licences and star counts again on 15 Dec 2026.

- [ponytail on GitHub](https://github.com/DietrichGebert/ponytail)
- [ub-mode on GitHub](https://github.com/unclebob/ub-mode)
- [ub-mode SKILL.md](https://github.com/unclebob/ub-mode/blob/master/SKILL.md)
- [crapper (CRAP score tool)](https://github.com/unclebob/crapper)
- [dryer (duplication tool)](https://github.com/unclebob/dryer)
- [mutator (mutation testing tool)](https://github.com/unclebob/mutator)
- [claude-mem on GitHub](https://github.com/thedotmack/claude-mem)
