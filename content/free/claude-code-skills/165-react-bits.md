---
id: 165-react-bits
title: Add 220+ free animated React components with your coding agent
summary: React Bits has free animated text, hover effects and 67 backgrounds that Claude Code, Cursor or Codex can add to your app.
short: 165
dm_word: SKILLS
added: 2026-12-23
checked: 2026-12-24
related: 154-sakuga-vfx-buttons, 157-make-interfaces-feel-better
---

React Bits is a free library of animated components for React: text effects, hover effects, cards, buttons and full moving backgrounds. Each one has a live demo with controls, so you can change the colors and speed before you copy any code.

The README lists 33 text animations, 39 animations, 48 components, 34 micro details and 67 backgrounds. Every one comes in JavaScript or TypeScript, with plain CSS or Tailwind.

[github.com/DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) by David Haz. MIT + Commons Clause licence. About 55,000 stars (checked 24 Dec 2026).

### Pick one first

Open [the backgrounds](https://reactbits.dev/c/backgrounds), drag the controls and note the name of the one you like.

### Add it with one command

Run this in your React project. The ending picks the version: `JS` or `TS`, then `CSS` or `TW` for Tailwind

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

### Or let your agent add them

This goes through the shadcn MCP server. It needs a `components.json` file in your project. If you don't have one, run `npx shadcn@latest init` first. Then add the `registries` part to that file and leave the rest as it is

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Then connect Claude Code and restart it

```bash
npx shadcn@latest mcp init --client claude
```

For Cursor, use `--client cursor` and switch the server on in Cursor's settings. For Codex, add these lines to `~/.codex/config.toml` yourself and restart Codex

```toml
[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]
```

Then ask. This is a starter prompt

```prompt
Look through the @react-bits registry with the shadcn MCP server and suggest three backgrounds that would fit my hero section. Tell me what each one looks like and which packages it adds. Wait for me to pick one, then add it behind the hero. Keep the text easy to read, respect reduced motion, and show me the change before you touch anything else.
```

### Before you start

- It's for React, including Next.js. The README links separate ports for Vue, Svelte and Solid.
- The licence is MIT plus a Commons Clause. You can use the components in your own apps and in paid work. You can't sell or share the components themselves, alone, in a bundle or as a port.
- React Bits Pro is a separate paid product with more components, blocks and templates. Everything on this page is in the free version.
- Moving backgrounds take work to draw. Use one per page and check it on a real phone before you ship.
- The README counts 67 backgrounds. The gallery on the site may show a slightly different number.

Links (checked 24 Dec 2026)

- [Gallery with live controls](https://reactbits.dev)
- [React Bits MCP guide, for every client](https://reactbits.dev/get-started/mcp)
- [shadcn MCP server docs](https://ui.shadcn.com/docs/mcp)
- [Licence](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md)
