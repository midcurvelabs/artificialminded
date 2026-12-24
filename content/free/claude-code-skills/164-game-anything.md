---
id: 164-game-anything
title: Turn what you're learning into a game you can play
summary: Game-Anything is a free tool that has your coding agent build a browser game around any topic, plus 22 games to play now.
short: 164
dm_word: SKILLS
added: 2026-12-23
checked: 2026-12-24
---

Game-Anything lets your coding agent turn a topic you're studying into a browser game. The thing you want to learn becomes the rules, so you have to use it to win. It's free, open source and made by HKUDS, the team behind CLI-Anything.

The README's own example is a warehouse robot that sorts crates. Every weighing drains its battery, so you pick the sorting algorithm that suits each truck. A request like that became Big-O Warehouse. You describe the game, the agent builds a first version, and you play it and say what to change.

[github.com/HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) by HKUDS. MIT licence. About 9,200 stars (checked 24 Dec 2026).

### Play one first, nothing to install

- [Twelve Months at the Bank](https://monetary.gameanything.cc/game/index.html?lang=en): you set the interest rates
- [GameHub](https://agx.cool/#/gamehub): all the free games. The README counts 22, including Big-O Warehouse (sorting algorithms), Street Band (music theory) and Objection! (courtroom evidence)

### Make your own

You need [Node.js](https://nodejs.org) 20.10 or newer. Make a new, empty folder, open a terminal in it and run

```bash
npx --yes game-anything@latest init
```

Then open that folder in your coding agent and ask. Swap in your own topic

```prompt
Use ga-start to make a game about how compound interest works. I'm a beginner. Ask me your questions first, then build a small first version I can play in the browser. After I've played it, I'll tell you what to change.
```

The README's warehouse example, word for word

```prompt
Make a game where a warehouse robot sorts crates. Every weighing drains its battery, so let me pick the sorting algorithm that suits each truck.
```

If something doesn't work, run this in the same folder to check the install

```bash
npx --no-install ga doctor --require-browser
```

### Before you start

- Free and MIT licensed, but you need a coding agent to run it. The README lists Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot and more. Claude Code needs a paid Claude plan or an API key.
- The setup is a big download. It fetches its own Chromium browser so the agent can look at what it builds.
- Python audio checks, Gymnasium and FFmpeg are a separate step. Run `npx --no-install game-anything setup .` only if you want them.
- On Windows, the README asks for Git Bash or WSL when you install from source. If the command above fails in your normal terminal, try it there.
- A game can teach something wrong and still be fun. The tool has its own checks, but compare the rules with your book or course before you study from it.
- The short says to ask for `ga-start`. That skill is still in the install, and the README now says you can simply write "Make a game about ...".

Links (checked 24 Dec 2026)

- [README: quick start and supported agents](https://github.com/HKUDS/Game-Anything#quick-start)
- [GameHub](https://agx.cool/#/gamehub)
