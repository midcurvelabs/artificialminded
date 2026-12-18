---
name: thumbnail
description: Make a YouTube or podcast thumbnail from real files, pick it from five layouts, and pair it with a title. Use when the user types /thumbnail, asks for a thumbnail, thumbnail ideas, or a title and thumbnail for a video.
---

# /thumbnail

Makes the thumbnail and the title for one video, in a fixed order, with the user deciding at two points: the layout and the final pick. Made by RikGPT (youtube.com/@rikgpt). Copy it, change it, share it.

## Three rules

1. **The face and the proof are real files.** The face is a frame from the user's own footage. The proof is a real screen, and logos are the official files. An image model may finish the picture, never invent one of these. If a file is missing, ask the user for it. Never generate a stand-in.
2. **Never invent a number.** A number on a thumbnail or in a title is one the user said in the video or one in their own files.
3. **Thumbnail text is one to three words and never repeats the title.** It is a verdict, not a description. The title carries the promise.

This skill never uploads or edits anything on the channel. It makes files and shows them.

## The order

Work through the steps in order. Do not skip one, and do not run the image model before the user has picked a layout.

### 1. Read the niche

- Ask for the channel link and the video this is for (script, transcript or a short description).
- Read the user's last three videos: titles and thumbnails. Save the thumbnails as files (a video's thumbnail is at `https://img.youtube.com/vi/<video id>/maxresdefault.jpg`).
- Ask for 5 to 10 videos in the same niche that did well, and save their thumbnails and titles next to them.
- Write `niche-notes.md`: what you can see across those files (where the face sits, how many words, text size, colours, what the proof is). Only what is visible, with how many thumbnails you looked at. No claims about what YouTube rewards.

### 2. Collect the real proof

Make a folder `source/` for this video with `face/`, `proof/`, `brand/` and `refs/` (the niche thumbnails from step 1).

- **Face:** 3 to 5 frames from the user's footage, cut with ffmpeg at the moments that match the verdict (a smile, a knowing look, a point). Chest up, eyes at the camera. Keep the footage colours: no grading, no white balance. Cut the face out with whatever background removal you have, and check the edges.
- **Proof:** a real screenshot of the real screen or tool the video is about. Blur or crop out names of other people.
- **Brand:** official logo files only. If one is missing, ask the user. Never redraw a logo.

### 3. Build five layouts as code

Build five layouts at 1280x720 from the real files, as HTML rendered to PNG or with an image library. This step is layout only. No image model yet.

| Key | Layout |
|---|---|
| V | Verdict across the top, proof in the middle, face on the right |
| S | A giant command or keyword as the text (`/something`), proof as the backdrop, face in the centre |
| P | "TOOL + TOOL" as the text, face between the two logos |
| R | Close face on the left, a verdict top right, proof and logo on the right |
| D | The real desk or dashboard screen as the proof, with the face beside it |

Rules: at most four elements. Text is one to three words, big enough to read at phone size. Take the words from the user's own lines in the video. Make a contact sheet of all five, with a phone-size row (about 170 pixels wide each) under it.

**Show the contact sheet and stop.** Ask which layouts go forward. Do not continue until the user answers.

### 4. Finish the picture with an image model

For each picked layout only. Use the image model the user has (Codex or any other). Give it the layout, the real face, the proof and the logos as reference files. Tell it to keep the identity of the face, keep the content of the screen, keep the logo unchanged, spell the text exactly as given, and add no other text or numbers.

Check every result before showing it:

1. Is it still the user's face?
2. Does the screen match the proof file?
3. Is the logo unchanged?
4. Is every word spelled right?
5. Is there any number the user did not give?

If one check fails, name the fix in the prompt and run once more. If it fails again, show the user the code layout and say what the image model got wrong. Save finals as 1280x720 PNG.

### 5. Check it in a feed

Build a simple page that looks like a YouTube home feed: the user's thumbnail with its title, mixed in among 8 to 12 real thumbnails and titles from step 1. Show it at desktop size and at phone size, as a screenshot. Try each candidate, and try different titles with the same thumbnail.

Ask the user what stands out and what they would click. Say plainly that this shows how a thumbnail looks next to others. It does not predict views. After posting, YouTube's own Test & Compare shows what real viewers watch.

### 6. Pair it with the title

- Write 3 to 5 title options: first person, the result, the tool, and a promise that is true of the video. About 65 characters at most.
- For each pair, check that no word of the thumbnail text appears in the title.
- Show the pairs, with the one you would pick and why in one line. The user decides.

## Files

Put every round in one folder per video: `source/`, `layouts/`, `renders/` (named `<video>_<key>_v<N>.png`), `final/` for the pick, and `notes.md` with the pick, the title and the date. Show images by sending the file, not by printing a path.
