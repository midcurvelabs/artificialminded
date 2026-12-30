---
id: lf31-free-video-tools
title: 12 free tools I use to edit video with Claude
summary: Mac setup for HyperFrames, Remotion, Three.js, auto-editor, Whisper, screen recording, OpenCV, Playwright, yt-dlp, Obsidian, FFmpeg and v2.
lf: 31
upload_sha256: 2047d5678f5ed677cdd41f656c8d91d992ab659d9600588dfa2d52dc94a65f44
no_prompt: true
added: 2026-12-27
checked: 2026-12-27
related: lf39-editing-styles, lf24-motion-repos-blind-test, 159-v2-video-version-history
video: 0ZGVXjfhuDM
video_title: 12 Free Tools That Make Claude INSANE at Video Editing
---

I cut this video from 28:20 to 6:20. For a first pass on your own footage, try [my silence settings](#lf31-free-video-tools-04-auto-editor-01-27) on a copy of one clip. Then listen to the first cut. Can you still hear the start of the next word?

<nav class="lf31-steps" aria-label="Jump to a tool by editing step">
  <div><strong>Capture</strong><span><a href="#lf31-free-video-tools-06-mac-screen-recording-02-33">Mac recorder</a><a href="#lf31-free-video-tools-08-playwright-03-21">Playwright</a><a href="#lf31-free-video-tools-09-yt-dlp-03-42">yt-dlp</a></span></div>
  <div><strong>Cut and read</strong><span><a href="#lf31-free-video-tools-04-auto-editor-01-27">auto-editor</a><a href="#lf31-free-video-tools-05-whisper-02-09">Whisper</a><a href="#lf31-free-video-tools-07-opencv-02-49">OpenCV</a></span></div>
  <div><strong>Graphics</strong><span><a href="#lf31-free-video-tools-01-hyperframes-00-17">HyperFrames</a><a href="#lf31-free-video-tools-03-three-js-01-04">Three.js</a></span></div>
  <div><strong>Assemble</strong><span><a href="#lf31-free-video-tools-02-remotion-00-45">Remotion</a><a href="#lf31-free-video-tools-11-ffmpeg-04-54">FFmpeg</a></span></div>
  <div><strong>Versions and notes</strong><span><a href="#lf31-free-video-tools-12-v2-05-13">v2</a><a href="#lf31-free-video-tools-10-obsidian-04-10">Obsidian</a></span></div>
</nav>

**On a Mac** · Open Terminal in a fresh project folder. Use [Homebrew](https://brew.sh/) for `brew`, [Node.js](https://nodejs.org/en/download) for `npm` and `npx`, and [Python 3](https://www.python.org/downloads/macos/) for OpenCV. Install just the tools you need. The timestamps below match the video.

I pay for Claude and usually use Grok to transcribe. You can run these examples without either. My cursor tracking and editing scripts are private.

### 01 HyperFrames · 00:17

I give Claude the words for a chapter card and the moment it should come in. It writes the HTML and animation. [HyperFrames](https://github.com/heygen-com/hyperframes) turns that into video. I use the same setup for my podcast intros.

```bash
npx skills add heygen-com/hyperframes
npx hyperframes init my-video
```

HeyGen’s local framework is free under Apache 2.0. [HyperFrames Studio](https://hyperframes.studio) has separate free and paid plans.

### 02 Remotion · 00:45

[Remotion](https://github.com/remotion-dev/remotion) holds my timeline in code. I can swap in the next take and keep the layout, chapter animations and transitions. This starts a new project with a choice of templates.

```bash
npx create-video@latest
```

The [Remotion licence](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) covers individuals, nonprofits and companies with up to three employees for free. Larger for-profit teams need a paid licence. Checked 27 Dec 2026.

### 03 Three.js · 01:04

For the opener in the video, I wanted the camera to move around a photo. [Three.js](https://github.com/mrdoob/three.js) lets Claude build the scene in a browser. HyperFrames renders the frames. Run this in the project that needs 3D.

```bash
npm install three
```

Three.js by mrdoob and contributors · MIT.

### 04 auto-editor · 01:27

[auto-editor](https://github.com/WyattBlue/auto-editor) finds quiet parts of the take. My starting threshold is `0.02`. I keep `0.15` seconds around speech so the cut leaves a little breathing room.

Put a copy of your clip in the folder as `raw.mov`. Preview the cut statistics first. This leaves your clip alone.

```bash
brew install auto-editor
auto-editor raw.mov \
  --edit audio:threshold=0.02 \
  --margin 0.15s --preview
```

To hear the result, write a separate file. If a word gets clipped, increase the margin and try again with a fresh output name.

```bash
auto-editor raw.mov \
  --edit audio:threshold=0.02 \
  --margin 0.15s \
  -o first-cut.mp4
```

auto-editor by WyattBlue · Unlicense.

### 05 Whisper · 02:09

When I record the same sentence three times, a transcript with timestamps lets me pick the best take. [whisper.cpp](https://github.com/ggml-org/whisper.cpp) runs OpenAI’s Whisper on my Mac. Once the model is on disk, I can work offline.

```bash
brew install whisper.cpp
```

Download the [English model, ggml-base.en.bin](https://huggingface.co/ggerganov/whisper.cpp/blob/main/ggml-base.en.bin) into the same folder as `raw.mov`. Install [FFmpeg](#lf31-free-video-tools-11-ffmpeg-04-54) first. These lines extract mono audio and print the transcript.

```bash
ffmpeg -n -i raw.mov -vn \
  -ar 16000 -ac 1 \
  -c:a pcm_s16le speech.wav
whisper-cli -m ggml-base.en.bin -f speech.wav
```

whisper.cpp by Georgi Gerganov and the ggml community · MIT. The [Homebrew package](https://formulae.brew.sh/formula/whisper.cpp) and the model are separate downloads.

### 06 Mac screen recording · 02:33

Press **Shift + Command + 5**, choose **Record Selected Portion** and draw a box around the app. Click **Record**. I keep my desktop and notifications out of the shot. Use the Stop button in the menu bar to finish.

[Apple’s screen recording guide](https://support.apple.com/en-us/102618) · Included with macOS.

### 07 OpenCV · 02:49

A whole desktop is hard to read on a phone. My script uses [OpenCV](https://github.com/opencv/opencv) to find a coloured cursor frame by frame. Those coordinates tell the edit where to zoom.

```bash
python3 -m venv .venv
.venv/bin/pip install opencv-python-headless
```

This installs the library in an isolated Python environment. You still need your own tracking code. OpenCV team · Apache 2.0. The [Python packaging tools](https://github.com/opencv/opencv-python) use MIT.

### 08 Playwright · 03:21

[Playwright](https://github.com/microsoft/playwright) drives a real browser. For the post in this video I captured the original embed and saved its source URL beside the screenshot. The first command adds the library to a Node project. The second downloads Chromium.

```bash
npm i -D playwright
npx playwright install chromium
```

Microsoft Playwright · Apache 2.0.

### 09 yt-dlp · 03:42

I use [yt-dlp](https://github.com/yt-dlp/yt-dlp) to collect video references for research. Only download material you have permission to use. I save the source with the clip so I can credit the creator later.

```bash
brew install yt-dlp
```

If a site changes and an old version stops working, run `brew upgrade yt-dlp`. The yt-dlp project releases its source under the Unlicense.

### 10 Obsidian · 04:10

I keep a Markdown note for each video with the take, the shots I need and the sources. [Obsidian](https://obsidian.md) lets me read the same files Claude works on. Start with one project folder and give your agent access to that folder only.

```bash
brew install --cask obsidian
```

Obsidian is closed source and [free for personal and work use](https://obsidian.md/pricing). Sync and Publish cost extra.

### 11 FFmpeg · 04:54

[FFmpeg](https://ffmpeg.org) cuts, joins and converts footage. I use its companion tool `ffprobe` to check a clip before touching the colour. This prints the codec, resolution and colour tags without changing the file.

```bash
brew install ffmpeg
ffprobe -hide_banner raw.mov
```

The FFmpeg project uses [LGPL 2.1 or later by default](https://ffmpeg.org/legal.html). Builds with certain optional components use the GPL.

### 12 v2 · 05:13

When the previous edit was better, I want to play both versions before I decide. [v2](https://v2.video) saves the project and lets me compare cuts in a browser. I use it locally. You need Git and FFmpeg.

Download the installer and read it first. Press **Q** to leave the viewer.

```bash
curl -fsSL https://v2.video/install.sh \
  -o v2-install.sh
less v2-install.sh
```

If you trust it, run the installer. Then initialise v2 in the video project you want to track.

```bash
sh v2-install.sh
v2 init
```

Ask your agent to save a version after each edit. Once you have two, run `v2 diff` to compare them. [v2 by agentnativeinc](https://github.com/agentnativeinc/v2) · MIT.

### What I tried next

I gave Claude the same prompt with ten motion graphics repos. [See the four I kept](https://youtu.be/xo3H428uhKY).

[Payton Bilodeau’s video](https://www.youtube.com/watch?v=vvGdsaCJWgA) inspired this list. The browser demo shows [a post by @elvar_official](https://x.com/elvar_official/status/2116192984299344372). I cropped [Funchier’s photo of Jack Doherty](https://commons.wikimedia.org/wiki/File:Jack_Doherty.jpg) for the 3D opener. The original and crop are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
