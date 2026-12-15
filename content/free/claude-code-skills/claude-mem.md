---
id: claude-mem
title: Give Claude Code a memory that survives new sessions
summary: claude-mem is a free, open source plugin that records what Claude Code does and feeds it back in your next session.
dm_word: MEMORY
added: 2026-10-30
checked: 2026-12-15
---

claude-mem is a free, open source plugin. It records what Claude Code does, compresses it into short summaries, and feeds the relevant parts back in your next session. One command to install.

### claude-mem: persistent memory in a local database

It hooks into the session (start, each prompt, each tool use, end), stores what happened in a local SQLite database, and brings the relevant parts back into later sessions. Search returns a compact index first, then full details only for the entries you pick, so it does not dump your whole history into context. You can also ask in plain English, like what did we decide about auth.

[github.com/thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) by thedotmack. Apache-2.0 licence. About 123,000 stars (checked 15 Dec 2026).

Install (recommended)

```bash
npx claude-mem install
```

Or from inside Claude Code

```bash
/plugin marketplace add thedotmack/claude-mem

/plugin install claude-mem
```

Skip the sign-in (flag from the docs)

```bash
npx claude-mem install --provider claude
```

Then ask Claude

```prompt
Use mem-search to find what we decided about authentication in this project and summarize it.
```

Or, in a fresh session

```prompt
What did we decide about the database schema last time, and why?
```

- Free and open source under Apache 2.0. Restart Claude Code after installing. It needs Node.js 20 or newer, and the docs ask for a recent Claude Code.
- Do not run `npm install -g claude-mem`. The README says that installs only the library, not the plugin.
- The installer asks you to sign in for CMEM Pro, a hosted memory option with a 30 day free trial and a subscription after that. The `--provider claude` flag skips it and uses your own Claude plan, so memory uses some of your plan usage.
- Privacy: memory is stored on your machine in `~/.claude-mem/`. To write the summaries, tool calls from your sessions go to the model provider you pick (your Claude plan, the hosted option, or your own OpenRouter or Gemini key). If Cloud Sync is on, the docs say it uploads your prompts and observation narratives to your cmem.ai account. Check your settings file.
- Wrap sensitive text in private tags to keep it out of storage, per the README. Do not rely on that for real secrets: secret redaction is a separate setting that the docs say is off by default.
- The project claims about 10 times fewer tokens from search-then-fetch. That is its own claim and I have not measured it.

### Use it well

- Install it once, then restart Claude Code. Memory builds up over a few sessions, so do not judge it on day one.
- Ask for specifics: name the feature or the decision you want recalled.
- Search first, fetch second. Let it list matches before it pulls full details.
- Keep real secrets out of your prompts anyway, private tags or not.
- Open `~/.claude-mem/settings.json` once to see which provider and sync options you ended up with.

### Sources

Checked 30 Oct 2026, and the repo link, licence and star count again on 15 Dec 2026.

- [claude-mem repo and README](https://github.com/thedotmack/claude-mem)
- [Installation docs](https://docs.claude-mem.ai/installation)
- [Configuration docs](https://docs.claude-mem.ai/configuration)
