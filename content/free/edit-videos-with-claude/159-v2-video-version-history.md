---
id: 159-v2-video-version-history
title: Bring back any cut Claude Code made to your video, with v2
summary: v2 saves a version after every edit your agent makes to a video, so you can compare versions and restore any cut exactly.
short: 159
dm_word: CUT
added: 2026-12-20
checked: 2026-12-20
---

You let Claude Code edit your video, and the best cut is gone. v2 is a free, open source tool that gives your video project a version history. It saves every version: code and text go through git, and footage, music and renders go into v2's own store, so any version comes back exactly.

It is built for making videos with a coding agent such as Claude Code or Codex. `v2 init` sets up the project and teaches your agent to save a version after each edit, with the prompt that asked for it. `v2 diff` opens every version in your browser, so you can play one, compare two and leave timed comments for the agent to fix. `v2 restore` brings an older cut back as a new version.

[github.com/agentnativeinc/v2](https://github.com/agentnativeinc/v2) by agentnativeinc. MIT licence. About 800 stars (checked 20 Dec 2026).

Install (macOS and Linux only. The command comes from the README: it downloads and runs a script, so read it first if you prefer)

```bash
curl -fsSL https://v2.video/install.sh | sh
```

Set up a video project and start versioning (v2 needs git and ffmpeg)

```bash
cd your-video-project   # or a new empty folder
v2 init                 # set up the project and teach your agent to use v2
claude                  # ask for edits as usual; the agent saves a version after each one
v2 log                  # list versions, newest first
v2 diff                 # play, compare and comment in the browser
v2 restore v3           # bring back version 3 exactly, saved as a new version
```

Then ask your agent (a starter prompt)

```prompt
This folder is a v2 video project. Make the edit I describe, then save a version with v2 so I can compare it with the last cut and restore the old one if I do not like it. After you save, tell me the version number and what changed.
```

- Free and MIT licensed. You bring your own agent. Claude Code needs a paid Claude plan or an API key.
- It versions the edits your agent makes. It does not edit video itself.
- The install script is for macOS and Linux. The README names no Windows support.
- It needs git and ffmpeg on your machine.
- `v2 push` uploads your versions to v2.video as private and prints a link you can share. Pushing sends your project's versions to that service, so only do it for projects you are happy to upload. Projects are private by default.
- A restore saves as a new version, so your history keeps growing instead of rewinding.
- It is a young project, so check the README for the current commands before you rely on it.

Links (checked 20 Dec 2026)

- [README: install and commands](https://github.com/agentnativeinc/v2)
- [v2.video](https://v2.video)
