---
id: 171-freefall-mac-agent
title: Talk to your Mac and let a free agent click for you
summary: Freefall is a free, open-source voice and screen agent for your Mac. Use a local model, or your own key.
short: 171
dm_word: SKILLS
added: 2026-12-24
checked: 2026-12-24
---

Freefall is a free, open-source app that listens to you, watches your screen and does the clicking, typing and scrolling. It calls itself an open-source alternative to OpenAI Skydive. You choose the model behind it: one running on your own Mac, or OpenAI, Anthropic, Gemini or OpenRouter with your own key.

It's an app, not a Claude Code skill. Claude Code and Codex can also use it to work in your Mac apps, through its MCP server.

[github.com/walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) by Walid Boulanouar. MIT licence. About 42,200 stars. Version 0.3.0 (checked 24 Dec 2026).

### Install the Mac app

You need an Apple silicon Mac with macOS 14 or newer. This line downloads the app, checks it against the release's checksum and opens it

```bash
curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh
```

Then, in the window that opens:

1. Click **See it work first**. It shows a practice run with no model, no key and no permissions.
2. Pick a model. **Demo** needs no key, **Local** uses [Ollama](https://ollama.com), which you install first with a model that can read images. Or paste a key.
3. Read what it sends and to whom, then allow Screen Recording, Accessibility and Microphone for Freefall. After Screen Recording, choose **Quit & Reopen**.
4. **Switch the mode to Dry-run for your first tries.** The app starts in Background mode, which really clicks. Dry-run only shows where it would click.
5. Click the menu bar icon and type a request, or hold Control + Space and talk. On a Mac with more than one keyboard layout it is Control + Shift + Space.

Talking needs a saved OpenAI key or a speech model you download in Settings > Voice (see the next part). Typing works without either.

Press **Esc twice** to stop everything.

### Keep everything on your Mac

A local model alone is not always enough, because your voice can still go out. You need all three:

1. Choose **Local** (Ollama) as the model.
2. In Settings > Voice, download a speech model and select it. The README recommends `parakeet:v3`, a 670 MB download. After that, speech is turned into text offline.
3. Don't save an OpenAI key in the app. With one saved, OpenAI also gets the action and the screen image for the safety check.

### Connect Claude Code

This part is more technical. The one-line install gives you the app only. The `freefall` command that Claude Code needs comes with the source install. You need Apple's Command Line Tools and Python 3.12 or 3.13 (or uv)

```bash
git clone https://github.com/walidboulanouar/freefall && cd freefall
make app
```

From that same folder, connect Claude Code, then restart it

```bash
claude mcp add --scope user freefall -- "$(pwd)/.venv/bin/freefall" mcp
```

This is enough for dry runs. To let Claude Code really work in your apps, first quit Freefall if it's open. Then, in the `freefall` folder, set your model key and start Freefall's server. Keys saved in the app don't count here. This is an example with an OpenRouter key

```bash
export OPENROUTER_API_KEY=your-key
.venv/bin/freefall serve --provider openrouter:anthropic/claude-haiku-5.5
```

Leave that running and open `app/build/Freefall.app` from the same folder. macOS sees it as a new app, so allow the permissions again.

**Claude Code can see your screen through these tools.** Those images go to Anthropic, even if Freefall itself uses a local model. Close anything private first.

Start with a prompt like this

```prompt
Use the freefall tools in dry-run mode only. Look at my screen, tell me which app is open, and plan how you would search for "weekend weather" in my browser. Show me each step. Do not switch to background or drive mode unless I say so.
```

### Before you start

- The app is free. With your own API key, you pay that provider for what you use.
- With an online model, your screen goes to that provider while Freefall works. Private mode in Settings > Privacy limits it to one app's windows.
- It asks before it sends, deletes, pays or enters a login. Leave those confirmations on.
- Intel Macs are not supported. Windows and Linux versions are previews, and the README says to expect rough edges.
- The app isn't signed with an Apple Developer ID yet. The install line clears the macOS warning for you after its checksum passes. If you download the DMG yourself, open it once, then click Open Anyway in System Settings > Privacy & Security.
- Only download it from the links here. The README warns about look-alike copies.

Links (checked 24 Dec 2026)

- [README: install, modes and safety](https://github.com/walidboulanouar/freefall)
- [What leaves your computer](https://github.com/walidboulanouar/freefall#what-leaves-your-computer)
- [Project site](https://freefall.run/)
