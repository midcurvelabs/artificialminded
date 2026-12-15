---
id: wrap-anything
title: Turn any data export into a Wrapped-style video
summary: Wrap Anything is a free skill that turns a CSV or JSON export into a Wrapped-style video you can preview and export.
dm_word: SKILLS
added: 2026-12-15
checked: 2026-12-15
---

A free skill that turns any data export into a Wrapped-style video. Give your coding agent a CSV or JSON export: your GitHub year, your Google Maps trips, your Letterboxd films, a list of favorites. It picks a style, plans the scenes (big counts, your top items, rankings, an end card) and writes the whole video as one p5.js sketch, with colors, fonts and text in constants you can edit. You get a preview page with an export button that records a 1080 by 1920 video at 60 frames a second.

[github.com/Butter-Creatives/wrap-anything](https://github.com/Butter-Creatives/wrap-anything) by Butter-Creatives. MIT licence. About 400 stars (checked 15 Dec 2026).

Install (run it in your project folder)

```bash
npx skills add Butter-Creatives/wrap-anything
```

Then ask your agent (put your export in the folder first)

```prompt
Make my 2026 Wrapped from this file with the wrap-anything skill. Plan the scenes first and show me the plan, then build it and open the preview page.
```

Codex, Cursor or another agent without the installer

```prompt
Read skills/wrap-anything/SKILL.md and follow it to make a Wrapped video.
```

- Free. The code is MIT. Made by Butter, not by Spotify, and not affiliated with Spotify.
- You need Node.js and a coding agent: Claude Code (a paid Claude plan or an API key), Codex or Cursor.
- Where to get your data: most apps have an export in their settings. Letterboxd exports your diary as a CSV, and Google Takeout exports your Maps data.
- Butter also has a free hosted version if you don't want to install anything (link in the README).

Links (checked 15 Dec 2026)

- [README: install, output size, examples](https://github.com/Butter-Creatives/wrap-anything)
- [Butter, the maker](https://www.butter.video/)
