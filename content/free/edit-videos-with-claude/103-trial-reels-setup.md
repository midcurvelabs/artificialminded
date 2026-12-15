---
id: 103-trial-reels-setup
title: One video in, five trial reels out
summary: Drop one raw video in a folder, Claude cuts five versions, each posts as an Instagram trial reel, and you get one report.
short: 103
dm_word: TRIAL
added: 2026-11-04
checked: 2026-11-04
---

The setup behind the reel. You drop one raw video in a folder, Claude cuts five versions, each one goes out as an Instagram trial reel, and Claude pulls the numbers back into one report.

### What happens

1. You drop one raw video in a folder. A script on your laptop notices it.
2. Claude cuts five versions. This part is yours to design. Give each version a different opening and a different hook line.
3. Each version is posted as a trial reel. Through Instagram's publishing API, so nobody has to tap publish. Trial reels are shown to non-followers first.
4. Instagram can pass a winner to your followers. If you set auto-share and a version does well. Otherwise you do it by hand in the app.
5. Claude pulls the numbers into one report. Views, watch time and early skips for each version, plus a plan for the next five.

### What you need first

- An Instagram professional account. Instagram's Help Center says trial reels need at least 200 followers on a professional account (1,000 on a personal one). Instagram can change that, so check the Help Center page in Sources.
- Access to Instagram's publishing API for that account. Meta's docs list the permissions per login type: `instagram_business_basic` and `instagram_business_content_publish` for Instagram Login.
- Each video reachable at a public URL while Instagram fetches it. Meta's docs require the video to sit on a publicly accessible server at publish time.
- Claude Code on a laptop that stays on while the script runs.

### 1. The API call

Three requests per version: create the container, wait until it is ready, publish it. The trial part is one extra field, `trial_params`, on the first request.

```bash
# Keep your token in an environment variable. Never paste it into a chat or a repo.
# IG_ID = your Instagram account id, IG_TOKEN = your access token

# 1. Create the trial reel container
curl -X POST "https://graph.instagram.com/v26.0/$IG_ID/media" \
  --data-urlencode "media_type=REELS" \
  --data-urlencode "video_url=https://your-host.example/v1.mp4" \
  --data-urlencode "caption=Your caption" \
  --data-urlencode 'trial_params={"graduation_strategy":"SS_PERFORMANCE"}' \
  --data-urlencode "access_token=$IG_TOKEN"
# returns {"id": "CONTAINER_ID"}

# 2. Ask until the container is ready (repeat every few seconds)
curl -G "https://graph.instagram.com/v26.0/CONTAINER_ID" \
  --data-urlencode "fields=status_code" \
  --data-urlencode "access_token=$IG_TOKEN"
# wait for "status_code": "FINISHED"

# 3. Publish it
curl -X POST "https://graph.instagram.com/v26.0/$IG_ID/media_publish" \
  --data-urlencode "creation_id=CONTAINER_ID" \
  --data-urlencode "access_token=$IG_TOKEN"
# returns {"id": "MEDIA_ID"}
```

### The one setting that matters

`trial_params` takes one field, `graduation_strategy`. Graduating means turning the trial into a normal reel that your followers can see.

| Value | What Meta's docs say |
|---|---|
| `SS_PERFORMANCE` | The trial reel is graduated automatically if it performs well. |
| `MANUAL` | You graduate it yourself in the Instagram app. |

Use `SS_PERFORMANCE` if you want a good version to reach followers without you. Use `MANUAL` if you want to look at the numbers first.

### What to know before you run it

- **No graduate call.** I found no API endpoint that graduates a trial reel after it is posted. The only routes are `SS_PERFORMANCE` at post time or a tap in the app. Claude cannot push a winner to your followers on its own.
- **The 72 hours.** Instagram's announcement says auto-share looks at views in the first 72 hours. Meta's developer docs do not give a window for `SS_PERFORMANCE`, so do not count on the same number through the API.
- Meta's docs cap an account at 100 API-published posts in a 24 hour moving period.
- Only you can see that a reel is a trial.
- Test with one version first. Check in the Instagram app that it shows as a trial reel before you let the loop run.

### 2. The folder-watcher prompt

Paste this into Claude Code in an empty project folder. It builds the script, then stops and asks before it posts anything.

```prompt
Build me a folder watcher that turns one raw video into five Instagram trial reels.

How it works:
1. Watch the folder ./drop. When a new video file appears and has stopped growing, start a job for it.
2. Cut five versions of the video with ffmpeg. Each version must open differently: a different first second and a different on-screen hook line. Keep the rest of the story the same. Save them as v1.mp4 to v5.mp4 in ./out/<video name>/ and write the hook line of each into a file next to it.
3. Write one caption per version. No hashtags.
4. Host each version at a public URL that Instagram can fetch. Ask me where to upload before you write that part, and delete each file from the host after it is published.
5. Post each version as an Instagram trial reel with the publishing API: POST /{IG_ID}/media with media_type=REELS, video_url, caption and trial_params={"graduation_strategy":"SS_PERFORMANCE"}. Then poll /{CONTAINER_ID}?fields=status_code until it says FINISHED, then POST /{IG_ID}/media_publish with creation_id. Check the current Instagram publishing docs first and use what they say, not what I wrote here, if they differ.
6. Keep a ledger file (ledger.json) with the video, version, hook line, container id, media id and time for every post, so nothing is ever posted twice.
7. 72 hours after a version is posted, pull its numbers (see the report step below) and write a report to ./reports/.

Rules:
- Read my token and account id from the environment variables IG_TOKEN and IG_ID. Never print them, log them or write them to a file.
- Before posting anything, check that the token belongs to my account by reading its username, and show it to me.
- Start in dry-run mode: do everything except the API calls and show me what would be sent. Only post when I say "go live".
- Post one version at a time and stop on the first error. No automatic retries.
- Stay under 100 API posts in 24 hours.

Start by showing me your plan and the file layout. Do not post anything yet.
```

### 3. The report

For each posted version, ask the insights endpoint for these metrics with `GET /{MEDIA_ID}/insights?metric=...`. Insights need their own permission, listed on Meta's insights reference page.

| Metric | What Meta says it is |
|---|---|
| `views` | Times the reel was played |
| `reach` | Unique accounts that saw it (estimated) |
| `ig_reels_avg_watch_time` | Average time spent playing the reel |
| `ig_reels_video_view_total_time` | Total playback time, replays included |
| `reels_skip_rate` | Share of initial views skipped within the first 3 seconds (estimated) |
| `shares`, `saved` | Shares and saves |

Drop-off is partial. The API gives you the early skip rate, not a second by second retention curve. For the full curve, open the reel's insights in the app and paste the numbers into the report. Meta marks `views`, `ig_reels_video_view_total_time` and `reels_skip_rate` as in development, and I could not confirm that insights return for a reel that is still a trial. If the call errors, take the numbers from the app.

Report template (save as `report-template.md`)

```markdown
# Trial reels report: {video name}, {date}

## Numbers, 72 hours after posting
| Version | Hook line | Views | Reach | Avg watch time | Skipped in first 3 s | Shares | Saves |
|---|---|---|---|---|---|---|---|
| v1 | | | | | | | |
| v2 | | | | | | | |
| v3 | | | | | | | |
| v4 | | | | | | | |
| v5 | | | | | | | |

Graduated to followers: {which versions, by auto-share or by hand}
Numbers I could not get from the API: {list, and where I took them from instead}

## What won
{The version with the best mix of views, watch time and low early skips. Say which numbers decided it.}

## Why I think it won
{Two or three reasons, each tied to a number above. Mark guesses as guesses.}

## Next five
{Five versions for the next video. Keep what worked, change one thing per version.}

## Ad candidate
{Yes or no. If yes, which version and what the numbers show. This is a suggestion. I decide, and nothing is spent without me.}
```

Ask Claude to read the last three reports before it plans the next five. That is how the loop gets better over time.

### Keep it safe

- Keep the dry-run rule. Do not let the script go live until one manual test post looked right in the app.
- Give the token only the permissions it needs, and keep it out of anything you share or commit.
- Five versions of the same video can look alike to Instagram. Change the opening, not only the caption.
- This is guidance and a prompt, not a guarantee of reach. Read Meta's docs below before you run it on your main account.

### Sources

API parameters, limits and metrics checked on 4 Nov 2026 against Meta's public docs.

- [Instagram Platform, content publishing](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/content-publishing): trial reels, `trial_params`, publish limit.
- [Instagram media insights reference](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media/insights): reel metrics.
- [Meta announcement, trial reels](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first-see-what-perfoms-best/) (December 2024): non-followers first, auto-share based on views in the first 72 hours.
- [Instagram Help Center, trial reels](https://help.instagram.com/1013292530224018/): eligibility. I could not load this page on 4 Nov 2026, so check the follower numbers there yourself.
