---
id: 143-firecrawl-local
title: Firecrawl Local turns any website into markdown files, on your own laptop
summary: One free binary scrapes, crawls and maps sites into clean markdown, and plugs into Claude Code, Cursor and Codex.
short: 143
dm_word: SKILLS
added: 2026-12-15
checked: 2026-12-15
---

Firecrawl put its web scraper on your own machine. Firecrawl Local is one binary that scrapes, crawls and maps websites, turns pages into clean markdown and plugs into your AI agent as an MCP server. Point it at a site and a folder fills up, one clean page per file. No database, no container, and no API key for local scrapes.

[github.com/firecrawl/firecrawl](https://github.com/firecrawl/firecrawl/tree/main/apps/local) by Firecrawl (Firecrawl Local lives in `apps/local`). AGPL-3.0 licence (checked 15 Dec 2026).

You need Rust and a C compiler. On a Mac, install the Xcode command line tools first (skip this if you already have them)

```bash
xcode-select --install
```

Install it from crates.io (the compile takes a few minutes)

```bash
cargo install firecrawl-local
firecrawl-local --version
```

Scrape one page and print its markdown

```bash
firecrawl-local scrape https://example.com --markdown
```

Crawl a site and save one markdown file per page (`--limit` caps the page count, the default is 100)

```bash
firecrawl-local crawl https://docs.firecrawl.dev --limit 50 --out ./pages
```

List every URL on a site

```bash
firecrawl-local map https://firecrawl.dev
```

Add it to your AI agent. `init` finds Claude Code, Claude Desktop, Cursor, Windsurf, Gemini CLI and Codex, and backs up each config file before changing it. Add `--dry-run` first to see the changes without writing them, then restart your agent.

```bash
firecrawl-local init
```

Then ask your agent (a starter prompt, swap in a site you are allowed to read)

```prompt
Use the Firecrawl tools to map https://docs.firecrawl.dev, pick the three pages most useful for a beginner, scrape them as markdown and summarise each in two sentences. Tell me about any page you could not fetch.
```

- Free and open source. Scraping, crawling, mapping and document parsing run on your machine and send nothing to Firecrawl.
- You need Node.js 22 or newer for the MCP server, which runs through `npx`.
- Pages that need JavaScript are rendered in Chrome or Chromium already on your machine. Without one, static pages still work and a page that needed a browser comes back with a warning.
- Search, pages that refuse your machine, and Alexandria data providers go to Firecrawl Cloud. Turn that off with `FIRECRAWL_CLOUD=off`. Search is keyless but rate limited, and the data providers need a free account.
- If your agent reads sites you do not trust, register the server as `firecrawl-local mcp --public-only` so a hidden instruction on a page cannot send it to your internal network.
- It reads `robots.txt` when crawling, and you are still responsible for each site's own scraping rules.
- Crawl jobs live in memory and expire an hour after they start.

Links (checked 15 Dec 2026)

- [Firecrawl Local README: install, commands and security](https://github.com/firecrawl/firecrawl/tree/main/apps/local)
- [Firecrawl repository](https://github.com/firecrawl/firecrawl)
