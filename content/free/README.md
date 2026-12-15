# Free guides content (`/free`)

Source for the public RikGPT free guides hub at `artificialminded.com/free`. Spec: rik-docs `02_projects/RikGPT/lead-magnets/2026-12-15-free-guides-hub-spec.md`.

```
content/free/
  <pillar-slug>/
    _pillar.md          the pillar guide's own frontmatter + intro
    <section-id>.md     one file per short (a section of the pillar guide)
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

Body: markdown. Use `###` for sub-heads (the section title is the `##`, rendered by the template; never write a `##` yourself). Fenced blocks:

- ` ```prompt ` a copy-paste prompt. Renders as a prompt box with a Copy button. Over 8 lines it collapses behind "Show full prompt".
- ` ```bash ` (or any language) a command. Renders as code with a Copy button.
- Tables, lists, links and `inline code` work as normal markdown.

## Rules

- Keep every fact, link, credit and licence from the source. Never invent a number; star counts and prices carry "(checked <date>)".
- Every third-party repo or skill: link, author, licence. No licence file means write "free on GitHub" and no licence claim.
- No em dashes. No "viral", no "grow your account".
- `checked` moves only when someone actually re-opened the links.
