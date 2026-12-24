---
id: 172-humanizer
title: Make AI drafts sound like you wrote them
summary: Humanizer is a free skill that checks your draft for 26 AI-writing patterns and rewrites it, in your own voice if you want.
short: 172
dm_word: SKILLS
added: 2026-12-23
checked: 2026-12-24
---

Humanizer is a free skill that edits AI-sounding English so it reads like a person wrote it. It checks your draft against 26 patterns, such as "it's not just X, it's Y", groups of three, sales language and leftover chatbot lines. The patterns come from [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), an advice page by Wikipedia editors, and from edits to real drafts.

One of the README's examples. Before: "Great question! The shop opens Friday. I hope this helps." After: "The shop opens Friday."

[github.com/blader/humanizer](https://github.com/blader/humanizer) by Siqi Chen (blader). MIT licence. About 84,000 stars (checked 24 Dec 2026).

### Install

In Claude Code (version 2.1.142 or newer), run these two lines one at a time

```text
/plugin marketplace add blader/humanizer
```

```text
/plugin install humanizer@humanizer
```

On an older Claude Code. The `npx` lines need [Node.js](https://nodejs.org)

```bash
npx skills add blader/humanizer --global --agent claude-code
```

For Codex. For Cursor, change `codex` to `cursor`

```bash
npx skills add blader/humanizer --global --agent codex
```

In Claude.ai or Claude Desktop, [download the ZIP](https://github.com/blader/humanizer/archive/refs/heads/main.zip) and upload it as a skill in Settings.

No terminal? Open [SKILL.md](https://github.com/blader/humanizer/blob/main/SKILL.md), copy it into any chat and paste your draft underneath.

### Use it

Match your own voice. Paste two or three paragraphs you wrote yourself, of the same kind as the draft

```prompt
Humanize this in my voice. Use only the facts in my draft.

Writing sample:
[paste something you wrote]

Draft:
[paste the text to edit]
```

Only want feedback

```prompt
Review this for AI writing patterns. Don't rewrite it.

[paste your text]
```

Want to see what it changed

```prompt
Humanize this and show the edits.

[paste your text]
```

### Before you start

- **Check every fact in the rewrite.** The README says Humanizer can add details that weren't in your draft. The line "Use only the facts in my draft" in the first prompt asks it not to.
- It works on English prose only.
- It isn't built to beat AI detectors, and the README says so. In a test of an earlier version, detectors still flagged most of the rewrites.
- The Undo Send example in the short comes from an earlier version of the README. The example there now has different wording.
- One pattern on its own proves little, and people write that way too. Use it to improve your own drafts, not to accuse someone of using AI.

Links (checked 24 Dec 2026)

- [README: all 26 patterns with before and after](https://github.com/blader/humanizer#the-26-patterns)
- [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- [skills.sh page](https://skills.sh/blader/humanizer)
