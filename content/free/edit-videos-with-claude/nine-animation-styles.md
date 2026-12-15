---
id: nine-animation-styles
title: Nine AI animation styles, one copy-paste prompt each
summary: Nine prompts that each make a 3.5 second, 1080p motion piece in a different style. Swap in your own subject.
dm_word: STYLES
added: 2026-11-08
checked: 2026-11-08
---

One copy-paste prompt per style. Each one makes a 3.5 second, 1080p motion piece. Made by @rikgpt. Prompts are free to use and change.

### How to use them

- Open Claude Code (or any Claude session that can build a HyperFrames project) in an empty folder.
- Paste one prompt. Where you see [BRACKETS], swap in your own subject.
- Ask Claude to render it and look at the frames. Fix one thing at a time.
- Prompts 3 and 5 are 3D. They take longer to render than the 2D ones.

### 1. Isometric

Cream blocks, three flat tones, long soft shadows. A prompt turns into a tiny building.

```prompt
Build a 1920x1080, 30 fps, 3.5 s HyperFrames scene in true isometric 2D SVG, redrawn every frame from timeline time. Warm cream ground (#FBF5EA to #EEE1CB) with a faint iso dot grid. Every block has flat faces in three tones (top lightest, left mid, right darkest) in espresso, cream, sand, orange and brown. Light from the front left; soft long shadows fall right, blurred and fading. Story: an orange tablet reading "build my app" sends small cubes along an L-shaped tile path to a build lot. Each cube leaps, swells into a floor in mid-air and drops onto the stack with a squash and bounce. Windows light floor by floor, then a roof lantern ignites with a halo, slow rays and a ring rolling across the ground. Camera glides, then pushes in. Moving on frame 0, climax near 2 s, no linear easing.
```

### 2. Paper-Cut

Layered cut paper at dusk with a paper moon and a plane towing a spark.

```prompt
Build a HyperFrames composition, 1920x1080, 30 fps, 3.5 s, silent, 2D: inline SVG and one paused GSAP timeline, seeded randomness only. Style: layered cut paper at dusk. The sky is one gradient sheet, deep navy to violet with a dusty rose horizon. Six hill layers run from hazy violet far away to near-black navy up close, each lighter at its ridge, with hand-cut edges, a soft dark shadow cast up onto the layer behind, a thin light rim, and a seeded paper grain tile in soft-light. Add a cream paper moon with glued craters and vellum halo rings, sitting low behind the far hill. A folded paper plane glides across, towing a glowing spark on a thread that swings with its speed. Parallax pan, moving from frame 0. At 1.8 s the plane crosses the moon, the spark flares warm, and a light ring ripples out, waking the stars.
```

### 3. 3D Data Chart

Smoked-glass bars rising out of a black floor, one accent bar, a number that pops. This one is 3D, so it renders slower.

```prompt
Build a 1920x1080, 30 fps, 3.5 s HyperFrames composition in Three.js (the `three` adapter, render only from `hf-seek` time). Six smoked-glass rounded bars rise out of a black floor, left to right, each on a spring with a small overshoot. Inside each bar a light column fills from dim at the base to a bright cap; the glass leads, the light follows two frames later. The floor is a faint grid with the bars mirrored underneath, fading with depth. A thin light line rides the bar tops, a dot on each. The tallest bar is the one accent colour: it gathers light at its foot, shoots up, and as it lands its number pops above it, a ring runs across the floor and the camera kicks. Slow orbit, crane up. Bloom on caps only, ACES, grain, vignette. HTML labels, 56 px plus.
```

### 4. Synthwave

Neon grid, striped sun, one shader, a signal spike through the sun.

```prompt
Build a 3.5 s synthwave motion card in HyperFrames, 1920x1080, 30 fps, silent, drawn by one WebGL2 fragment shader from timeline time (no clock, seeded randomness only).

World: a magenta neon grid on a black floor scrolling toward camera and fading into pink haze at the horizon; a big yellow-to-orange-to-hot-pink sun with horizontal gaps that widen and slide down; two low violet mountain ridges with pink and cyan rim lines; faint twinkling stars.

Action: a cyan signal trace with a white core runs left to right across the floor. At 1.5 s it climbs a tall heartbeat spike through the sun. The sun flares, sparks burst from the tip, and a ring of light rolls across the grid, bending the lines. The floor surges, then everything eases back to cruise.

Finish: bloom on brights only, slight chromatic aberration, ACES tone map, vignette, grain. Start mid-motion, never freeze.
```

### 5. 3D Explainer

Studio slabs that stack and slam into one block with an acid rim. This one is 3D, so it renders slower.

```prompt
Build a 4 s, 1920x1080, 30 fps HyperFrames piece in Three.js (three adapter, render only on `hf-seek`, seeded randomness). Dark studio, soft fog, a polished black floor whose reflection blurs with distance. Three graphite slabs (rounded boxes, clearcoat, roughness 0.36) each carry one big word on the front face and a thin warm light line around the top edge. Frame 0 is already moving: the first slab is mostly up. The other two dip, spring off the floor, arc over and drop onto it; each landing dips the stack. At about 1.9 s they spread apart, then slam into one block: one white frame, a two-frame hold, seams vanish, an acid rim draws down the corners and closes round the base. Soft key, hemisphere fill, slow dolly arc, kick on impact, sub-frame motion blur. Bloom on light lines only, ACES, grain. Words at least 56 px.
```

### 6. Maths Diagram

Textbook figure drawn stroke by stroke. Swap in your own idea.

```prompt
Make a 1920x1080, 30 fps, 3.5 s HyperFrames motion graphic in a maths textbook diagram style. Paper white (#F3F1EA) with a faint 50 px graph grid, 4 px ink lines (#15171C), one red pen accent (#E4502C) only for the key relation. Draw everything stroke by stroke in inline SVG (pathLength 1, dashoffset 1 to 0, cubic or quart ease out; pens never bounce). IBM Plex Mono labels, at least 56 px, written in letter by letter. Subject: [YOUR IDEA, e.g. 1,000 tokens is about 750 words] as one figure: hatched blocks under a curly brace, dashed construction lines fanning down to a number line, shaded regions pouring after them, an equals sign bending into ≈ as a counter lands, a scale arrow, a double underline under the answer. Ink corner tab "FIG. 6". Frame 0 already mid-stroke, climax at 2 s, slow camera push, marching dashes, nothing freezes.
```

### 7. Cartoon Explainer

Toon paper robot, squash and stretch, a rate limit gauge that slams red.

```prompt
Build a 3.5 s HyperFrames clip, 1920x1080, 30 fps, silent, in a toon paper cartoon style: flat 2D SVG shapes, thick uniform dark ink outline (12 px, non-scaling stroke), flat fills with one shadow tone each, no gradients. Palette: warm tan wall and floor, cream, teal, rust, ochre, sage. Add faint seeded paper grain and a line boil (SVG turbulence displacement, new seed 12 times a second).

Scene: a boxy robot with a screen face hops and throws envelopes into a RATE LIMIT dial meter; each catch kicks the needle up with a springy overshoot. At 1.6 s the needle slams the red stop, the robot flinches, inhales, then squashes into a slump as a "sigh" cloud floats from its mouth.

Bouncy squash and stretch, follow-through on antenna and arms, frame 0 mid-hop. Draw every frame from timeline time. Text 56 px or more, 1 or 2 words.
```

### 8. Blueprint

Cyan wireframe on navy: a device tips back and bursts into labelled parts.

```prompt
Build a 3.5 s HyperFrames motion card, 1920x1080, 30 fps, silent, in a BLUEPRINT style. Subject: [OBJECT] and up to five parts.

Look: deep navy radial ground (#10305C to #050E22), faint cyan drafting grid, thin sheet border with ticks, vignette, fine grain. All line work is 2D SVG in cyan #63DCFF with a soft glow; hidden edges dashed, assembly axes dash-dot.

Method: define every shape in plan coordinates and project it each frame through one orthographic camera, so the same lines are a flat drawing, a tilted slab and an exploded stack.

Motion: frame 0 is mid-stroke as a pen traces the outline and its dimension lines; it tips back, coils, then bursts into layers on staggered springs. Leader callouts snap on with 64 px mono labels. Keep turning to the last frame. No brand marks.
```

### 9. Glow Network

A white-hot core, orbiting nodes with light trails and a pulse ring.

```prompt
Build a HyperFrames composition, 1920x1080, 30 fps, 3.5 s, silent: a GLOW NETWORK. Near-black ground (#030407) with a faint cold lift around the centre. A white-hot core with three tilted orbit rings in ice blue (#7CCBFF), seen at about 25 degrees: front halves bright and thick, back halves faint and passing behind the core. Six glowing nodes ride the rings at different speeds, each pulling a tapered light trail. Thin links flash node to node with a travelling spark, faster and faster. At 1.2 s everything slows, one node turns acid (#D7FF3F), a ring of light closes on it, and it fires a streak that arcs into the core. On 1.7 s the core flashes, a pulse ring rolls across the orbit plane, each ring lights as it passes, spokes reach every node. Draw on a 2D canvas from HyperFrames time only: additive light layer, multi-blur bloom, grain, vignette.
```
