---
id: 154-sakuga-vfx-buttons
title: Make your app's buttons squash, burst and land like anime
summary: Sakuga VFX is a free set of UI controls with anime-style effects, one file each, and a copy prompt button for your agent.
short: 154
dm_word: SKILLS
added: 2026-12-20
checked: 2026-12-20
---

Sakuga VFX turns ordinary UI controls into controls that react like anime. At rest they look plain. Press the button and it squashes flat, a burst goes off behind it and a drawn ドン lands. The toggle smears across and throws up a splash, the slider thumb stretches and kicks up clouds behind it, and the text input kicks up dust at the caret with every key.

Every effect is drawn in code, one file per control, with no dependencies and no build step for you. In the gallery each control has an install line and a "Copy a prompt for your agent" button. The prompt points a coding agent at the real file and tells it to wire it into your app, not redraw it. The repo started with 12 classic controls and now lists 31 (19 newer ones were added), so the gallery is bigger than the short showed.

[github.com/finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) by finktheartist. MIT licence. About 1,690 stars (checked 20 Dec 2026).

Look at the live gallery first and press a few things

```bash
open https://sakuga-vfx.vercel.app
```

Or run the gallery yourself from a clone of the repo (from the repo folder, then open `http://localhost:8000/`)

```bash
python3 -m http.server 8000
```

Add one control to your project with the shadcn CLI. It puts the file in `public/sakuga-vfx/`

```bash
npx shadcn add finktheartist/sakuga-vfx/button
```

Then load it with a plain script tag and use its element (the README's own example)

```html
<script src="button.js"></script>
<sakuga-button>Confirm</sakuga-button>
```

Or paste a prompt into your agent. This is a starter prompt, and the gallery's own "Copy a prompt for your agent" button writes a more exact one for each control

```prompt
Add the Sakuga VFX button to my app. Use the real file from https://github.com/finktheartist/sakuga-vfx (the button folder), install it with `npx shadcn add finktheartist/sakuga-vfx/button`, and wire it in where my main call-to-action is. Do not redraw the effect. Show me the change before you run anything, and tell me if the effect gets clipped by a parent element.
```

- Free and MIT licensed. Needs nothing beyond the file itself.
- The README says it was checked in headless Chromium, with real touch, pointer and key events. Safari, Firefox and real phones were not checked when the short was made, so test those yourself before you ship it.
- File size: each control carries its own painted parts. The toggle's file (`toggle.js`) is about 600 KB in the repo today, because the 43 painted frames live inside it. The short said about 500 KB, so check the size of the control you add.
- The effects canvas sits on top of everything at the highest z-index and ignores the pointer. Effects behind a control are drawn inside it and can be clipped by a parent with `overflow: hidden`.
- Reduced motion turns every effect off. The springs and state changes stay.
- The controls are web components. Colours are `--sk-*` CSS variables, so a page's own `:root` values win over the defaults.
- Expect to adjust things. An agent's first pass at wiring a control into your own layout may need fixes.

Links (checked 20 Dec 2026)

- [Live gallery](https://sakuga-vfx.vercel.app)
- [README: controls, install and limits](https://github.com/finktheartist/sakuga-vfx)
