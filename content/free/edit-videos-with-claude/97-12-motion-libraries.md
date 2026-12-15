---
id: 97-12-motion-libraries
title: 12 libraries that let Claude code your motion effects
summary: Twelve free motion libraries with the licence, a ship-or-not note and a starter prompt for each.
short: 97
dm_word: EFFECTS
added: 2026-11-04
checked: 2026-12-15
---

This is the full list from the reel. For each one you get the link, what it does, the GitHub stars, the licence, what to check before you ship, and a prompt to paste. I first checked every repo, star count and licence on 4 Nov 2026, and checked them again on 15 Dec 2026. Star counts below are from 15 Dec 2026.

### Read this before you ship anything

- Not all twelve are free for commercial use. Seven are plain MIT or Zlib (WebGL Fluid, postprocessing, tsParticles, Flubber, Rough.js, three.js, ShaderGradient). Blender is GPL, and what you make with it is yours. GSAP is free but under its own licence. Hydra and Theatre.js Studio are AGPL. LYGIA is personal use only.
- LYGIA is free for personal and noncommercial use only. You get a 30-day trial for commercial work, then you need a commercial licence or a sponsor or contributor Patron License.
- Hydra and Theatre.js Studio are AGPL-3.0. That licence can force you to publish your own code. Keep Studio out of your production bundle.
- GSAP is free, even for commercial use, but it is not open source. It uses a proprietary no-charge licence with one restriction on no-code animation builders.

### The twelve at a glance

| # | Library | Stars (checked 15 Dec 2026) | Licence | Status |
|---|---|---|---|---|
| 1 | [WebGL Fluid Simulation](#1-webgl-fluid-simulation) | 17,029 | MIT | Ship it |
| 2 | [postprocessing](#2-postprocessing) | 3,095 | Zlib | Ship it |
| 3 | [tsParticles](#3-tsparticles) | 9,172 | MIT | Ship it |
| 4 | [Flubber](#4-flubber) | 7,043 | MIT | Ship it |
| 5 | [GSAP](#5-gsap) | 32,301 | GSAP no-charge licence (proprietary) | Free, read the terms |
| 6 | [Rough.js](#6-roughjs) | 21,624 | MIT | Ship it |
| 7 | [three.js](#7-threejs) | 121,260 | MIT | Ship it |
| 8 | [Blender](#8-blender) | 23,669 | GPL | Free, your output is yours |
| 9 | [LYGIA](#9-lygia) | 3,580 | Prosperity 3.0 (noncommercial) | Personal use only |
| 10 | [ShaderGradient](#10-shadergradient) | 3,397 | MIT (declared, no LICENSE file) | Ship it, one note |
| 11 | [Hydra](#11-hydra) | 2,793 | AGPL-3.0 | AGPL, read first |
| 12 | [Theatre.js](#12-theatrejs) | 13,318 | Apache-2.0 core, AGPL-3.0 Studio | Core yes, Studio AGPL |

Stars move every day, so treat them as a snapshot.

### How to use this

- Pick the effect you want from the list below.
- Read its "Before you ship" note, especially if the site earns money.
- Copy the starter prompt into Claude Code, inside your own project, and swap in your details.

Or paste the whole list at once. This block gives Claude all twelve with their licences, then you say which effect you want.

```prompt
Here are 12 libraries I can use for motion effects on my site. Pick the right one for the effect I ask for, use the install command, and tell me the licence terms before you build anything.

1. WebGL Fluid Simulation (https://github.com/PavelDoGreat/WebGL-Fluid-Simulation): Smoke-like fluid that swirls and follows your cursor or finger. It runs on the GPU in the browser. Licence: MIT. Status: Ship it.
2. postprocessing (https://github.com/pmndrs/postprocessing): Glitch, bloom and the split-colour look (chromatic aberration) as effects on top of a three.js scene. Licence: Zlib. Status: Ship it.
3. tsParticles (https://github.com/tsparticles/tsparticles): Particle bursts, confetti, fireworks and animated particle backgrounds. There are wrappers for React, Vue, Angular, Svelte and more. Licence: MIT. Status: Ship it.
4. Flubber (https://github.com/veltman/flubber): Morphs one SVG shape into another smoothly, even when the two shapes look nothing alike. Licence: MIT. Status: Ship it.
5. GSAP (https://github.com/greensock/GSAP): The animation workhorse. Timelines, scroll triggers and text splitting, so type can animate in letter by letter. Licence: GSAP standard no-charge licence. Status: Free, read the terms.
6. Rough.js (https://github.com/rough-stuff/rough): Draws shapes with a hand-drawn, sketchy look on canvas or SVG. Licence: MIT. Status: Ship it.
7. three.js (https://github.com/mrdoob/three.js): The standard 3D library for the web. It also has an ASCII effect built into its examples, and Claude can write shattering objects on top of it. Licence: MIT. Status: Ship it.
8. Blender (https://github.com/blender/blender): The free desktop 3D app. Claude can script it with Python (bpy) to build, animate and render scenes. Licence: GPL (source GPL v2 or later, downloads GPL v3 or later). Status: Free, your output is yours.
9. LYGIA (https://github.com/patriciogonzalezvivo/lygia): A shader library: ready-made GLSL, HLSL, Metal, WGSL and CUDA functions for noise, blur, colour, lighting and more. Licence: Prosperity Public License 3.0 (noncommercial). Sponsors and contributors get a separate Patron License. Status: Personal use only.
10. ShaderGradient (https://github.com/ruucm/shadergradient): Animated mesh gradients that drift and flow, for React, Framer and Figma. Licence: MIT (declared in the README and the npm package). Status: Ship it, one note.
11. Hydra (https://github.com/hydra-synth/hydra): Livecoded, audio-reactive visuals in the browser, built by chaining small functions like an analog video synth. Licence: AGPL-3.0. Status: AGPL, read first.
12. Theatre.js (https://github.com/theatre-js/theatre): A motion design editor for the web. You shape timelines and camera moves in a visual studio, then play them back with code. Licence: Apache-2.0 for @theatre/core, AGPL-3.0 for @theatre/studio. Status: Core yes, Studio AGPL.

Rules: never use LYGIA in a commercial project. Only use Hydra, or @theatre/studio in a shipped bundle, if I confirm the AGPL is fine. Always respect prefers-reduced-motion. The effect I want is: <describe it here>
```

### 1. WebGL Fluid Simulation

**Ship it.** Smoke-like fluid that swirls and follows your cursor or finger. It runs on the GPU in the browser.

- Repo: [github.com/PavelDoGreat/WebGL-Fluid-Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) by PavelDoGreat. Live demo: [paveldogreat.github.io](https://paveldogreat.github.io/WebGL-Fluid-Simulation/)
- Stars: 17,029 on GitHub (checked 15 Dec 2026). Licence: MIT.

**Get it.** No npm package. The repo is one `script.js` and a demo page, so ask Claude to adapt it into your site.

**Before you ship.** It is heavy on the GPU, so lower the resolution on phones and switch it off when the visitor prefers reduced motion. The demo ships a settings panel (dat.gui). Leave that out of your site. Keep the MIT notice. The last update was in November 2024, so it is stable but not moving.

**Starter prompt**

```prompt
Add a smoke-like fluid effect to my site that follows the cursor, adapted from PavelDoGreat/WebGL-Fluid-Simulation (MIT). Put it on a fixed full-screen canvas behind my content, with pointer-events off on the canvas and the pointer listeners on window. Lower the simulation resolution on mobile, turn it off for prefers-reduced-motion, and keep the MIT licence notice in the source.
```

### 2. postprocessing

**Ship it.** Glitch, bloom and the split-colour look (chromatic aberration) as effects on top of a three.js scene.

- Repo: [github.com/pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) by pmndrs.
- Stars: 3,095 on GitHub (checked 15 Dec 2026). Licence: Zlib.

**Get it**

```bash
npm install three postprocessing
```

**Before you ship.** It needs three.js as a peer dependency, so keep the two versions in step. Glitch bursts that flash can bother some visitors, so keep them short and rare, and let people turn them off.

**Starter prompt**

```prompt
Using the postprocessing library (pmndrs, Zlib) on my existing three.js scene, set up an EffectComposer with a RenderPass and an EffectPass that adds bloom and chromatic aberration, plus a glitch effect that fires for half a second when the user hovers the hero. Give each effect one intensity variable at the top of the file, and switch all of them off for prefers-reduced-motion.
```

### 3. tsParticles

**Ship it.** Particle bursts, confetti, fireworks and animated particle backgrounds. There are wrappers for React, Vue, Angular, Svelte and more.

- Repo: [github.com/tsparticles/tsparticles](https://github.com/tsparticles/tsparticles)
- Stars: 9,172 on GitHub (checked 15 Dec 2026). Licence: MIT.

**Get it**

```bash
npm install @tsparticles/engine @tsparticles/slim
npm install @tsparticles/confetti   # only if you want confetti
```

**Before you ship.** Use the slim bundle, not the full one, to keep your page light. Cap the particle count on phones and pause the effect when the tab is hidden. Keep the MIT notice.

**Starter prompt**

```prompt
Use tsParticles (@tsparticles/engine and @tsparticles/slim) to add a subtle particle background to my hero, and @tsparticles/confetti to fire a confetti burst when the signup form succeeds. Keep the particle count low on mobile, pause when the tab is hidden, and skip both for prefers-reduced-motion.
```

### 4. Flubber

**Ship it.** Morphs one SVG shape into another smoothly, even when the two shapes look nothing alike.

- Repo: [github.com/veltman/flubber](https://github.com/veltman/flubber) by veltman.
- Stars: 7,043 on GitHub (checked 15 Dec 2026). Licence: MIT.

**Get it**

```bash
npm install flubber
```

**Before you ship.** Shapes that are very different can twist in odd ways halfway through, so check the in-between frames. The last code change was in November 2022. It still works, but do not expect updates.

**Starter prompt**

```prompt
Use flubber to morph my logo SVG path into a circle and back when the user hovers it. Use flubber.interpolate to get the in-between shapes and drive it with requestAnimationFrame over 600 ms with an ease-in-out curve. Show me the in-between frames so I can check they look right.
```

### 5. GSAP

**Free, read the terms.** The animation workhorse. Timelines, scroll triggers and text splitting, so type can animate in letter by letter.

- Repo: [github.com/greensock/GSAP](https://github.com/greensock/GSAP). Licence text: [gsap.com/standard-license](https://gsap.com/standard-license)
- Stars: 32,301 on GitHub (checked 15 Dec 2026). Licence: GSAP standard no-charge licence.

**Get it**

```bash
npm install gsap
```

**Before you ship.** GSAP is free, including for commercial work and including the old paid plugins like SplitText and MorphSVG. But it is not open source. It runs on a proprietary licence that Webflow owns (the repo shows no standard licence on GitHub). The one hard limit: you may not use GSAP inside a tool that lets people build visual animations without code, if that tool competes with Webflow's animation builder, unless you get their written consent. Normal websites, apps and client work are fine, and Webflow's FAQ says AI-written code that uses GSAP is not a prohibited use. They can revise the licence, so recheck it when you start a big project.

**Starter prompt**

```prompt
Use GSAP with the SplitText plugin to animate my hero headline in letter by letter on page load, with a short stagger and a small upward movement. Register the plugin correctly for my bundler, keep the heading readable to screen readers, and show the plain headline with no animation for prefers-reduced-motion.
```

### 6. Rough.js

**Ship it.** Draws shapes with a hand-drawn, sketchy look on canvas or SVG.

- Repo: [github.com/rough-stuff/rough](https://github.com/rough-stuff/rough) by rough-stuff.
- Stars: 21,624 on GitHub (checked 15 Dec 2026). Licence: MIT.

**Get it**

```bash
npm install roughjs
```

**Before you ship.** The wobble is random, so every redraw looks different unless you fix the seed. Ask Claude to fix it, or the shapes will jitter. GitHub showed the repo still being updated on 15 Dec 2026.

**Starter prompt**

```prompt
Use Rough.js (roughjs) to turn my pricing section's boxes, underlines and arrows into hand-drawn sketch versions on an SVG overlay. Keep the roughness modest, fix the random seed so nothing jitters on redraw, and draw each shape in once when it scrolls into view.
```

### 7. three.js

**Ship it.** The standard 3D library for the web. It also has an ASCII effect built into its examples, and Claude can write shattering objects on top of it.

- Repo: [github.com/mrdoob/three.js](https://github.com/mrdoob/three.js). ASCII effect example: [webgl_effects_ascii.html](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_effects_ascii.html)
- Stars: 121,260 on GitHub (checked 15 Dec 2026). Licence: MIT.

**Get it**

```bash
npm install three
```

**Before you ship.** Import only what you use, because a big 3D bundle slows your page. Test on a mid-range phone. Shattering is not a built-in feature. Claude writes it by splitting a mesh into fragments, so ask for a cap on the fragment count. Keep the MIT notice.

**Starter prompt**

```prompt
Using three.js, build a 3D scene on my landing page with one object that shatters into fragments and drifts apart as the user scrolls past it. Use AsciiEffect from three/addons for an ASCII version I can toggle with a button. Cap the fragment count for mobile, and stop rendering when the canvas is off screen.
```

### 8. Blender

**Free, your output is yours.** The free desktop 3D app. Claude can script it with Python (bpy) to build, animate and render scenes.

- Repo: [github.com/blender/blender](https://github.com/blender/blender). Download and licence: [blender.org/about/license](https://www.blender.org/about/license/)
- Stars: 23,669 on GitHub (checked 15 Dec 2026). Licence: GPL (source GPL v2 or later, downloads GPL v3 or later).

**Get it**

```bash
# Download Blender from blender.org, then run a script with:
blender --background --python your_script.py
```

**Before you ship.** Blender is a desktop app, not a web library. You render a video or export a model (glTF) and put that on your site. The GitHub repo is only a mirror. Development happens at projects.blender.org, and cloning the mirror can throw Git LFS errors. The licence does not cover what you make: Blender says renders, movie files and .blend files are your property, including for commercial use. One catch: Python add-ons you publicly release must use a GPL-compatible licence.

**Starter prompt**

```prompt
Write a Blender Python script (bpy) that creates a simple object, fractures it into pieces, applies rigid body physics so the pieces fall apart, adds a slow camera move, and renders a 5 second MP4 at 1080p. I will run it headless with blender --background --python. Add a comment at the top that says how to run it and what to change.
```

### 9. LYGIA

**Personal use only.** A shader library: ready-made GLSL, HLSL, Metal, WGSL and CUDA functions for noise, blur, colour, lighting and more.

- Repo: [github.com/patriciogonzalezvivo/lygia](https://github.com/patriciogonzalezvivo/lygia) by patriciogonzalezvivo. Licence text: [LICENSE.md](https://github.com/patriciogonzalezvivo/lygia/blob/main/LICENSE.md). Patron License: [lygia.xyz/license](https://lygia.xyz/license)
- Stars: 3,580 on GitHub (checked 15 Dec 2026). Licence: Prosperity Public License 3.0 (noncommercial). Sponsors and contributors get a separate Patron License.

**Get it.** See the repo README. Claude can pull in the functions you need with `#include` lines or by copying the files.

**Before you ship.** This is the one to be careful with. LYGIA is not MIT, even though it looks like most shader libraries. It is free for noncommercial use (hobby projects, study, experiments) and for charities, schools and public bodies. For commercial use you get a 30-day trial, and one trial covers your whole company. After that you need a commercial licence. The README says sponsors and contributors are covered by the Patron License, and you can also buy a permanent licence tied to one version. If you have doubts, the README says to email the author. A client job or a monetised site counts as commercial. The licence text must travel with any copy you make.

**Starter prompt**

```prompt
Use LYGIA shader functions for a grain and noise effect in this personal, non-commercial experiment. Keep the LYGIA licence text in the project, and at the end give me a list of every LYGIA file you used, so I can replace them with something else if this project ever turns commercial.
```

### 10. ShaderGradient

**Ship it, one note.** Animated mesh gradients that drift and flow, for React, Framer and Figma.

- Repo: [github.com/ruucm/shadergradient](https://github.com/ruucm/shadergradient) by ruucm.
- Stars: 3,397 on GitHub (checked 15 Dec 2026). Licence: MIT (declared in the README and the npm package).

**Get it**

```bash
npm i @shadergradient/react @react-three/fiber three three-stdlib camera-controls
```

**Before you ship.** The repo has no LICENSE file at the top level, but the README's licence section says MIT and the npm package `@shadergradient/react` declares MIT. If your lawyer or your client needs a file, ask the authors to add one. It needs React and three.js, and the versions of `@react-three/fiber` and React have to match. The README has a table for that. Give it a plain CSS gradient fallback.

**Starter prompt**

```prompt
Add a ShaderGradient (@shadergradient/react) animated mesh gradient as the background of my hero section in my React app. Use soft, slow movement and brand colours I will give you. Check the React and @react-three/fiber versions against the compatibility table in the README, and give me a static CSS gradient fallback for reduced motion and slow devices.
```

### 11. Hydra

**AGPL, read first.** Livecoded, audio-reactive visuals in the browser, built by chaining small functions like an analog video synth.

- Repo: [github.com/hydra-synth/hydra](https://github.com/hydra-synth/hydra). Editor: [hydra.ojack.xyz](https://hydra.ojack.xyz). Engine on npm: hydra-synth ([github.com/ojack/hydra-synth](https://github.com/ojack/hydra-synth))
- Stars: 2,793 on GitHub (checked 15 Dec 2026). Licence: AGPL-3.0.

**Get it**

```bash
npm install hydra-synth
```

**Before you ship.** Hydra is AGPL-3.0, a strong copyleft licence. If it ships inside your site or product, expect to publish that code under the AGPL too. That is fine for experiments, live visuals and open projects. For closed or client work, pick another library. This is not legal advice, so ask someone before you ship it commercially. The README still calls it experimental and says it works on Chrome and Chromium, so test other browsers.

**Starter prompt**

```prompt
Use hydra-synth to build a full-screen audio-reactive visual that reacts to the microphone, as a standalone experiment page. Put a short comment at the top that says the code is AGPL-3.0 because of Hydra, and keep the page separate from the rest of my site.
```

### 12. Theatre.js

**Core yes, Studio AGPL.** A motion design editor for the web. You shape timelines and camera moves in a visual studio, then play them back with code.

- Repo: [github.com/theatre-js/theatre](https://github.com/theatre-js/theatre)
- Stars: 13,318 on GitHub (checked 15 Dec 2026). Licence: Apache-2.0 for `@theatre/core`, AGPL-3.0 for `@theatre/studio`.

**Get it**

```bash
npm install @theatre/core @theatre/studio
```

**Before you ship.** Two licences in one project. The core is Apache-2.0. The Studio (the editor) is AGPL-3.0. Per the README you only use Studio while you design, and your final bundle includes only the core, so only Apache applies. Make sure Claude loads Studio in development only. The public repo was last pushed in August 2024, and the README says development moved to a private repo for 1.0. The newest npm release I could find on 4 Nov 2026 was 0.7.2 from May 2024. So treat it as slow-moving.

**Starter prompt**

```prompt
Use Theatre.js to build a camera move for my three.js scene that I can edit on a timeline. Import @theatre/studio only in development (behind an environment check) so it never lands in the production bundle, export the animation state to a JSON file, and load that JSON with @theatre/core in production.
```

### Sources and check date

First checked on 4 Nov 2026: star counts and licences on each GitHub repo, the licence files and READMEs for LYGIA, GSAP, Theatre.js, Hydra and ShaderGradient, GSAP's licence page, and Blender's licence page. Package licences and versions come from the npm registry. On 15 Dec 2026 I re-opened all twelve repos and re-read the star counts and licences from GitHub.

- Stars change daily and repos change licences rarely. Recheck the licence page before a client launch.
- Nothing here is legal advice. If a licence matters to your business, ask a lawyer.
- Claude writes the effect, but you still look at it on a real phone before you ship it.
