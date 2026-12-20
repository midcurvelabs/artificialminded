---
id: 155-diagram-design
title: Make your coding agent draw diagrams in your brand, not Mermaid slop
summary: Diagram Design is Cathryn Lavery's free skill. One clean HTML file per diagram, 54 types, in your own colors and fonts.
short: 155
dm_word: SKILLS
added: 2026-12-20
checked: 2026-12-20
---

Diagram Design is a free agent skill by Cathryn Lavery that draws diagrams as one self-contained HTML and SVG file. Ask your agent for an architecture diagram, a quadrant or a sequence in plain words and it picks the type, states its plan and writes a file you can open by double-clicking. The README lists 54 diagram types and puts it plainly: no shadows, no Mermaid slop.

Two parts make it useful for a real brand. Onboarding: tell the agent to onboard diagram-design to your website and it pulls your palette and fonts, shows a proposed change, and applies it once you say yes, so every diagram after that matches your site. Import: point it at old draw.io, Mermaid, Excalidraw or PlantUML files and it redraws them in the same design system. You can export a diagram to PNG or SVG for slides or Figma.

[github.com/cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) by Cathryn Lavery. MIT licence. About 83,000 stars (checked 20 Dec 2026).

Install (run it in your project folder)

```bash
npx skills add cathrynlavery/diagram-design
```

Or in Claude Code, as a plugin (this also gives you the slash commands)

```bash
/plugin marketplace add cathrynlavery/diagram-design
/plugin install diagram-design@diagram-design
```

Or in Codex

```bash
codex plugin marketplace add cathrynlavery/diagram-design
codex plugin add diagram-design@diagram-design
```

Then ask your agent, starting with your brand

```prompt
Onboard diagram-design to https://yoursite.com. Show me the colors and fonts you found and the proposed change, and wait for my yes before you apply it.
```

```prompt
Make me an architecture diagram of my app: frontend, backend, database, Redis cache. State your plan first, then write the diagram as one HTML file.
```

Redraw an old file (Claude Code plugin commands, from the README)

```bash
/diagram-design:import-mermaid architecture.mmd --size=slide-16x9 --detail=simplified
/diagram-design:import-drawio platform.drawio
/diagram-design:import-excalidraw whiteboard.excalidraw
```

Export for slides or Figma (Claude Code plugin command, from the README)

```bash
/diagram-design:export-diagram path/to/diagram.html
```

- Free and MIT licensed, but you need a coding agent to run it, such as Claude Code or Codex. Claude Code needs a paid Claude plan or an API key.
- PNG export needs a one-time setup from the README: `pip install playwright && playwright install chromium`. SVG export does not.
- The plain `npx skills add` install gives you the skill only. The slash commands above come with the plugin installs.
- Brand onboarding fetches your website, and the README says the skill asks for your confirmation before it contacts the URL.
- Without onboarding, diagrams use the default jet-black and tangerine palette.
- The README itself says when not to use it: for diagrams that live in Git and change every sprint, use Mermaid, because it diffs and GitHub renders it.
- PlantUML import covers sequence and class diagrams only.

Links (checked 20 Dec 2026)

- [README: install, onboarding, import and export](https://github.com/cathrynlavery/diagram-design)
- [Gallery of all 54 diagram types](https://cathrynlavery.github.io/diagram-design/)
- [Website](https://diagramdesign.dev)
