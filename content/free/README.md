# Free guides content (`/free`)

Source for the public RikGPT free guides hub at `artificialminded.com/free`. Spec: rik-docs `02_projects/RikGPT/lead-magnets/2026-12-15-free-guides-hub-spec.md`.

```
content/free/
  <pillar-slug>/
    _pillar.md          the pillar guide's own frontmatter + intro
    <section-id>.md     one file per short or long-form
```

The pillar slug is the URL: `content/free/edit-videos-with-claude/` serves `/free/edit-videos-with-claude`. A section's `id` is its anchor: `/free/edit-videos-with-claude#104-claude-code-edit-7-steps`.

## Frontmatter

Simple `key: value` lines between `---` fences. A value may be a block: `key: |` followed by lines indented with two spaces. No other YAML.

### `_pillar.md`

| Key | Required | What |
|---|---|---|
| `title` | yes | Short name, used in cards, chips and `<title>` ("Edit videos with Claude") |
| `h1` | yes | Page headline ("Edit videos with Claude: the complete guide") |
| `subline` | yes | One sentence under the headline |
| `description` | yes | Meta description, 140 to 160 characters |
| `order` | yes | 1, 2, 3: position in chips and on the index |
| `started` | yes | `YYYY-MM-DD`, first section's date |
| `video` | no | YouTube id of the matching long-form, embedded on click |
| `video_title` | with `video` | The long-form's title |
| `before` | yes | Block: the "Before you start" box, one item per line |
| `today` | yes | One action for "Do this today" |
| `copy_for_claude` | yes | Block: the prompt the "Copy for Claude" button copies. It must tell Claude to fetch this page's URL and walk the reader through it step by step |

The body under the fences is the intro (markdown, 1 to 3 short paragraphs).

### `<section-id>.md`

| Key | Required | What |
|---|---|---|
| `id` | yes | `<short-number>-<slug>` (or `<slug>` when there is no short). Lowercase, hyphens. Equals the file name |
| `title` | yes | A claim or a promise, e.g. "Edit your videos with Claude Code in 7 steps" |
| `summary` | yes | One line for the index card, under 140 characters |
| `short` | no | Short number, e.g. `104` |
| `dm_word` | no | The Instagram DM word that sends this section, e.g. `CUT` |
| `added` | yes | `YYYY-MM-DD` the section went live (the original page date) |
| `checked` | yes | `YYYY-MM-DD` the links and facts were last verified |
| `start_here` | no | `true` to feature it in "Start here" on the index (max 5 across all pillars) |
| `video` | long-form sections | YouTube id of the long-form the section comes from. Embedded in the section, adds the "From the video" label and chip. The server inserts it after public release |
| `video_title` | with `video` | The video's live title |
| `upload_sha256` | optional | Exact upload fingerprint from the registration command |
| `opening_sha256` | optional | Description opening fingerprint from the registration command |
| `lf` | long-form sections | Long-form number, e.g. `20`. The `id` must start with `lf20-` |
| `related` | no | Comma-separated section ids (any pillar) shown as "Related" links under the section, e.g. `140-tokeneconomizer, opus-vs-sonnet-cost` |
| `no_prompt` | no | `true` for a long-form section that is a tour or setup with no copy-paste prompt (the check otherwise requires a ```prompt block) |

Body: markdown. Use `###` for sub-heads (the section title is the `##`, rendered by the template; never write a `##` yourself). Fenced blocks:

- ` ```prompt ` a copy-paste prompt. Renders as a prompt box with a Copy button. Over 8 lines it collapses behind "Show full prompt".
- ` ```bash ` (or any language) a command. Renders as code with a Copy button.
- Tables, lists, links and `inline code` work as normal markdown.

## Rules

- Keep every fact, link, credit and licence from the source. Never invent a number; star counts and prices carry "(checked <date>)".
- Every third-party repo or skill: link, author, licence. No licence file means write "free on GitHub" and no licence claim.
- No em dashes. No "viral", no "grow your account".
- `checked` moves only when someone actually re-opened the links.

## Long-form sections (from 17 Dec 2026)

A long-form video gets one section, id `lfNN-<slug>` (for example `lf20-token-check-prompt`), titled as a claim, in the pillar that fits. It holds the prompt in a ```prompt block, what it does, the embedded video (`video:`) and `related:` links to the short sections on the same topic. Copy prompts word for word from the video's files or the transcript. A prompt that was only described in the video, never shown or written down, does not get a section.

Checklist when a long-form is packaged:

1. List every prompt, skill, repo or setup the video shows or promises, with its time. Skip anything only described.
2. Pick the pillar. A topic with no pillar needs Rik's yes on the new pillar's name before it is built.
3. Write the section, run `npm run free:check` and check it renders locally.
4. Publish the section before the video or on release day. Register it for automatic embedding as described below.
5. Only then does `/packaging` link it in the description, as a short link on our own domain, `https://artificialminded.com/lfNN` (Rik, 17 Dec 2026: no UTM tail on show, and line 1 stays about the video). Add one line per video to `redirects()` in `next.config.mjs` (307 to `/free/<pillar>?utm_source=yt&utm_medium=description&utm_content=lfNN#<section-id>`). The line sits next to the thing it gives away, e.g. "Copy it, or grab it from the free hub: https://artificialminded.com/lf20". No section live means no hub line, and never the bare `/free` link.
6. After the deploy, open the short link, check it lands on the section with the UTMs, and confirm the prompt's first line is on the page.

### Automatic YouTube players for RikGPT long-forms

A new section with `lf: NN` and an id of `lfNN-<slug>` joins the [shared workflow](https://github.com/midcurvelabs/artificialminded/actions/workflows/guide-embeds.yml). Use a unique number. Keep both player fields empty by omitting them until the video is public. The regular description link `https://artificialminded.com/lfNN` identifies the guide. The pinned comment alone is invisible to the channel feed.

Register the package when preparing the guide. Run the command from this checkout, substituting the actual number. It records a fingerprint of the first 160 characters of the description after whitespace normalization. That allows a match even if an earlier description went into YouTube Studio without the link.

```bash
python3 scripts/guide_embeds.py register ~/Documents/rik-docs/02_projects/RikGPT/packaging/packs/lfNN.json
```

If the exact upload is known, append `--video-id "$VIDEO_ID"` locally. Its fingerprint takes precedence over all other signals. Keep private IDs and URLs out of this public repo. Save the resulting metadata with the guide in the normal site release. When the pack is still in draft, a temporary local JSON file with its id, project, kind and description works too.

GitHub Actions checks the public RikGPT feed every ten minutes. It rejects Shorts, other channels, ambiguous matches and unavailable players. It checks YouTube oEmbed, inserts the current public ID and title once, runs the guide checks, commits the matched files and verifies production. It leaves existing players alone. It never writes to YouTube.

The feed is a rolling window. Publish the guide by release day. Use `python3 scripts/guide_embeds.py check` for a dry run and `python3 -B scripts/test_guide_embeds.py` for tests. A manual workflow run also tests a public control player. For an older video outside the feed, confirm it is public and embeddable before adding its metadata manually. Pre-rollout guides without a player are left alone unless explicitly registered.
