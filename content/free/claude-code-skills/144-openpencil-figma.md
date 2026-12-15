---
id: 144-openpencil-figma
title: Open your Figma files in a free editor Claude Code can edit
summary: OpenPencil opens .fig files, lets Claude Code read and change every layer, and exports the design as JSX with Tailwind.
short: 144
dm_word: SKILLS
added: 2026-12-15
checked: 2026-12-15
---

OpenPencil is a free design editor that opens your Figma files, so Claude Code can edit them and turn them into code. It opens native .fig files (and .pen and .sketch). With the app open, its MCP server lets Claude Code read every layer and change it: frames, text, colors, components. It reads the real file, not a screenshot. Then one command exports your design as JSX with Tailwind, so the design and the code come from the same file.

[github.com/open-pencil/open-pencil](https://github.com/open-pencil/open-pencil) by open-pencil. MIT licence. About 10,700 stars (checked 15 Dec 2026).

Step 1: the app (Mac, with Homebrew)

```bash
brew install --cask openpencil
```

Step 2: connect Claude Code (terminal)

```bash
npm install -g @open-pencil/mcp
claude mcp add --scope user open-pencil -- openpencil-mcp
```

Optional: the skill that teaches your agent the tools

```bash
npx skills add open-pencil/open-pencil
```

Then ask Claude Code (with your file open in OpenPencil)

```prompt
Use the open-pencil tools. Look at the frame I have selected, list what is on it, then make the headline bigger, give the main button our brand color and tighten the spacing. Show me what you changed.
```

Design to code (needs the CLI: `npm install -g @open-pencil/cli`)

```bash
openpencil export design.fig -f tailwind-jsx
```

- Free. The code is MIT. It is not made by Figma.
- Runs on macOS 13 or later, Windows 10 or later, Linux with WebKitGTK 2.40 or later, or in the browser at cloud.openpencil.dev. Windows and Linux installers are on the releases page.
- Claude Code connects to the running desktop app, so keep OpenPencil open while it works.
- It is in active development with rough edges. Work on a copy of your .fig file.
- Claude Code runs on your own Claude plan. The editor's built-in chat (Cmd J) needs your own API key.
- Official builds send one anonymous ping a day and share usage stats only if you agree. The privacy page says how to turn it off.

Links (checked 15 Dec 2026)

- [README: install, MCP, export](https://github.com/open-pencil/open-pencil)
- [OpenPencil privacy page](https://openpencil.dev/overview/privacy)
