---
id: 104-claude-code-edit-7-steps
title: Edit your videos with Claude Code in 7 steps
summary: Teach Claude Code your editing style once, add a free editing skill, then send one prompt and get a cut.
short: 104
dm_word: CUT
added: 2026-11-05
checked: 2026-12-15
start_here: true
---

You teach it your style once, then every video after that uses it. Here is the setup behind each step, with the prompts to paste.

### What you need

- Claude Code, on a paid Claude plan or with an API key.
- `ffmpeg` and Python.
- An ElevenLabs API key for the transcripts, used by the skill in step 3.
- Optional: an Apify account (step 2) and a paid Higgsfield plan (step 4).

### Step 1. Open Claude Code

Make one folder for your raw footage, open your terminal there and start it:

```bash
cd /path/to/your/videos
claude
```

### Step 2. Add your references

Paste links to a few videos you love and have it study how they're edited. Three is enough. Then save that style to a file, so you only do this once.

```prompt
Here are three videos I love: <link 1>, <link 2>, <link 3>.

Study how they are edited: hook, pacing, cuts per minute, captions, zooms, b-roll, sound. Then write what you found to a file called STYLE.md in this folder, as rules you can follow. Use STYLE.md for every video you edit here.
```

**If it can't open Instagram links,** connect Apify and it pulls the reels for you. In Claude Code run:

```bash
/plugin install apify
```

Then run `/mcp` to sign in to Apify, and ask it to use the Instagram scraper on your links. Apify accounts are free to start, and runs use your Apify credits. Details: [Apify for Claude Code](https://docs.apify.com/integrations/claude-code-cli). It works in the Claude Code CLI; support for the Claude Code app is still in development.

### Step 3. Add a video editing skill

A skill tells Claude how to actually edit. The one I'd start with is [video-use](https://github.com/browser-use/video-use): free, MIT licensed, and it cuts, grades and captions from a word-level transcript. It is made by browser-use, not me (about 32,000 stars, checked 15 Dec 2026).

```bash
git clone https://github.com/browser-use/video-use
cd video-use
ln -s "$(pwd)" ~/.claude/skills/video-use
pip install -e .
brew install ffmpeg
cp .env.example .env
```

Then open `.env` and add your `ELEVENLABS_API_KEY`. The `brew` line is for Mac. On another system, install ffmpeg the usual way.

### Step 4. Prep your footage

Put your take in the folder, plus any image you want in the video. Name the files so you can refer to them: `take.mp4`, `product.png`.

**If you want AI to make those visuals,** connect Higgsfield. It needs a paid Higgsfield plan. Send Claude Code this:

```prompt
Set up Higgsfield for me so I can generate images and videos from here.
1. Install the CLI: run npm i -g @higgsfield/cli
2. Authenticate: run higgsfield auth login and let me complete the sign-in in the browser.
3. Install the companion skills: run npx skills add higgsfield-ai/skills
Tell me when it is ready.
```

Source: [Higgsfield's setup page](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent).

### Step 5. Drop everything in

Everything sits in the folder you opened in step 1, so Claude Code can see it. Prefer Codex? Same idea, you just point it at the same folder and the same style file.

### Step 6. Send the prompt

```prompt
Use the video-use skill. Edit take.mp4 into a vertical 9:16 short, following STYLE.md.

Cut the mistakes, retakes and long pauses. Keep my best take of each line. Add captions, and use the images in this folder where they fit.

Tell me your plan first and wait for my OK before you cut anything.
```

### Step 7. Let it render, then ask for changes

It writes the finished video to an `edit` folder next to your footage. Watch it, then ask for changes in plain English:

```prompt
Cut the pause at 0:14, make the captions bigger, and move the product image to the part where I name it.
```

When a note keeps coming back, have it added to `STYLE.md`, so the next video starts better.
