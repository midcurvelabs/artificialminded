---
id: faceless-openscreen
title: Have your agent record the demo of your change, with OpenScreen
summary: A free screen recorder your coding agent can drive: it plans, records, edits and exports the demo of your feature.
dm_word: CUT
added: 2026-12-26
checked: 2026-12-26
---

OpenScreen is a free screen recorder and editor. With its demo skill, your agent plans the shots, records your app, edits the take and exports an MP4.

[github.com/getopenscreen/openscreen](https://github.com/getopenscreen/openscreen). Created by Siddharth Vaddem and now developed under the getopenscreen organisation. MIT licence.

### Try it on one change

Open your project in Claude Code or Codex and paste

```prompt
Install the OpenScreen demo skill with `npx skills add getopenscreen/openscreen --skill openscreen-demo -y`, then follow it to make a demo video of the change on this branch. Show where the user starts, what they click and what changes. Record the app window with sample data. Export an MP4 and show me the local file. Ask before attaching it to a pull request.
```

### The one manual step

If OpenScreen is missing, the skill installs it only once you agree. It then connects its tools and asks you to open a new session. Do that in the same project and say **continue the OpenScreen demo**.

On a Mac, allow Screen Recording and Accessibility. You need macOS 13 or later.

### Before you share it

Watch the whole MP4. Check the click, the result and the edges of the screen for anything private. Approve an attachment only after you have checked the video and the pull request it goes to. The [skill's steps](https://github.com/getopenscreen/openscreen/blob/main/plugin/skills/openscreen-demo/SKILL.md) cover delivery.

### What it costs

OpenScreen is free for personal and commercial use. Your agent still uses your plan or credits. The project says it is under active development, so expect rough edges.
