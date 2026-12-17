---
id: lf09-claude-edit-system
title: My full Claude edit system: 8 steps from script to scheduled post, with the prompt for each
summary: Grok writes, I film once, Claude edits and queues. The 8 steps, 8 rules and a prompt per step from the LF09 video.
dm_word: SYSTEM
video: S6EW0r0AZcc
video_title: How I Edit Every Video With Claude Code (Full System)
lf: 09
related: 104-claude-code-edit-7-steps, 103-trial-reels-setup, 147-rea-video, lf08-brief-and-critic
added: 2026-12-17
checked: 2026-12-17
---

This is the pipeline behind the RikGPT shorts, written so you can copy its shape. Grok writes the script, I film one take, Claude edits, I review on one page, and Claude writes the captions and queues the post. I touch the video twice: once with the camera, once with a review page. Everything between is Claude.

It is not one prompt, it is not hands-off, and it is not a template pack. It is eight small steps and a handful of rules. Under each step is the prompt I start from. Replace the names in brackets and the folder names with yours.

### The 8 steps, with the prompt for each

**1. Grok writes the script.** Grok researches the topic and writes the script with three hook options and a visuals brief per line. It lands as a page in a Notion database with the status "Hooks ready".

```prompt
Research [topic]. Write a script that reads in under 55 seconds. Give me 3 hook options and a visuals brief for every line. Mark the one line worth saving.
```

**2. Claude loads the teleprompter.** One command copies every "Hooks ready" script into a folder on Drive, one text file per clip.

```prompt
Copy the teleprompter text of every page with status "Hooks ready" into the Drive folder "Teleprompter", one .txt per clip. Skip pages already synced.
```

**3. You film one take.** You read the script off the teleprompter in one take and drop the file in the batch folder. That is touch one. No prompt for this one, it is your job. Keep it under 60 seconds.

**4. Claude edits it.** Claude transcribes the take, cuts flubs and retakes, then writes the edit as a spec file with one insert per beat: b-roll, a proof screenshot, or a motion graphic. A fast check runs on the spec, and the render comes after, in one background job.

```prompt
You edit one short at a time. Read the run-state file first. Transcribe the take, cut flubs and retakes, keep my ad-libs. Write the edit spec with one insert per beat (b-roll, proof, or motion). Run the spec check and fix the spec until it passes. Do not render. Do not wait on anything. Report a one-line verdict and update the run-state file.
```

**5. Claude checks its own work.** A separate checker session judges the render against a short rubric and returns PASS or a numbered fix list. Two passes at most before you see it.

```prompt
Judge this render against the rubric. Return PASS or a numbered fix list. Do not edit anything. Maximum two iterations.
```

**6. You review on one page.** The cut and its layout frames go on one review page. You watch, drop timestamped notes and press Send to Claude. Layout frames are approved before any render. That is touch two.

```prompt
Read the submitted notes. Fix each one in the spec. Tag what changed. Send the changes through the layout check before any re-render.
```

**7. Claude writes the captions.** Claude writes the publish pack from a caption spec: the caption, the YouTube title and description, an X post and the feed cover. A script checks the caption format and fails anything that breaks the spec.

```prompt
Write the publish pack for this short using the caption spec: caption, YouTube title and description, X post, cover text. Run the caption check and fix anything it flags.
```

**8. Claude publishes to the queue.** Claude pushes the approved short into the posting queue for Instagram, TikTok and YouTube Shorts. It adds to the queue and never posts now.

```prompt
Add the approved short to the posting queue for Instagram, TikTok and YouTube Shorts using the publish pack. Never post now. Show me what goes where before you push.
```

### The 8 rules that make it work

1. **One session per gate.** Intake, layout check, render notes: each is a fresh Claude session that ends when its review page is up. Never one session per clip.
2. **State lives in a file, not in the chat.** A small run-state file says which short is at which gate. A new session reads it and knows where to start.
3. **Cheap models do cheap jobs.** Mechanical fixes and checks go to a small model. The expensive model only does motion design and pipeline code.
4. **Never poll.** Renders run in one background job. A hook blocks sleep loops and log tailing, because waiting in a chat burns your plan.
5. **Preview on stills before you render.** A layout check on frames is cheap. A render is not.
6. **Fix the spec or the take, never loosen the gate.** If a check fails, the edit is wrong, not the check.
7. **Ask before anything that costs money.** Show the dry-run cost first.
8. **Review on one page, not in chat.** Notes with timestamps, one Send button. Claude reads the notes, fixes, tags what changed.

### Build your own in an afternoon

1. **Make a script template.** One page per short: script, three hooks, a visuals brief per line. Let your research model fill it.
2. **Pick one folder for takes and one for renders.** Claude reads the first and writes the second. No renders inside your code or notes folders.
3. **Write the edit as a spec file, not a timeline.** A JSON file listing cuts, captions and inserts per beat. Claude edits the file, a renderer turns it into video. Specs are cheap to change and diff.
4. **Add two checks before you ever see a render:** a spec check (lengths, overlaps, safe areas) and a critic pass against a short rubric.
5. **Build one review page.** A video, a notes box, a Send button that writes a file Claude can read.
6. **Write the caption spec once.** One sentence per line, keyword in the hook, platform rules per account. Add a script that fails bad captions.
7. **Connect your posting tool's queue.** Push to the queue, not to "post now". You keep the schedule.

The full interactive version of this page, with each step's inputs and outputs, is [the Claude Edit System](/system). If you want the hands-on version for one video, start with [Edit your videos with Claude Code in 7 steps](#104-claude-code-edit-7-steps).
