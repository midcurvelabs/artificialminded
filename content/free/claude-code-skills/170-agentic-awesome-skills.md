---
id: 170-agentic-awesome-skills
title: Find one skill for your coding agent
summary: Search Agentic Awesome Skills by task, read the instructions and try one skill on a small example.
short: 170
dm_word: SKILLS
added: 2026-12-29
checked: 2026-12-29
---

Start with a job you did twice this week. Say you reviewed two pull requests and missed a test case on both.

Open the [Agentic Awesome Skills catalog](https://aaskills.tech/core/) and search for “PR review”. When I recorded the short, the catalog had 3,882 skills. You can use them with tools including Claude Code, Codex and Cursor.

### Try one skill

1. Open a result and read its SKILL.md. Check what it asks your agent to run and which files it needs.
2. Follow the [project’s single skill instructions](https://github.com/sickn33/agentic-awesome-skills) for your agent. Use the GitHub CLI option shown in the video to get just the one you picked.
3. Open a sample project and ask your agent to review a small change.

```prompt
Use the review skill to look at this diff. Which behavior changed? Give me one test that would have caught a mistake here. Leave the files alone.
```

Compare the answer with your own review. Did it spot the missing case? That's the test I'd use before adding the skill to my usual workflow.
