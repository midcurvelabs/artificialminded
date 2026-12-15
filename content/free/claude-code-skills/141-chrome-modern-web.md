---
id: 141-chrome-modern-web
title: Chrome's free skill that steers Claude away from old web code
summary: Modern Web Guidance gives your coding agent current web guides and a scan for legacy patterns already in your code.
short: 141
dm_word: SKILLS
added: 2026-12-08
checked: 2026-12-08
---

Google Chrome's free skill that steers your coding agent away from old web code. It is a set of web guides your agent looks up while it works, plus a scan that flags old patterns already in your code. Your agent can then swap heavy JavaScript for what the browser already does. The Google Chrome, Microsoft Edge, Mozilla Firefox and MDN teams look after it, with the web community.

Chrome says unguided coding agents pass only about 50% of the checks in its eval suite, and around 90% with Modern Web Guidance. The misses it lists include keyboard focus, dark mode, dialogs, layout shifts, XSS defenses and passkeys.

[github.com/GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) by GoogleChrome. Apache-2.0 licence. About 30,700 stars (checked 15 Dec 2026).

Install (terminal, opens a wizard)

```bash
npx modern-web-guidance@latest install
```

Or as a Claude Code plugin

```bash
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome
```

Then, after the plugin install

```bash
/reload-plugins
```

Or in Codex

```bash
codex plugin marketplace add GoogleChrome/modern-web-guidance
codex plugin add modern-web-guidance@googlechrome
```

Scan your project (run it in the project folder)

```bash
npx modern-web-guidance@latest legacy-scan .
```

Then ask your agent

```prompt
Use Modern Web Guidance to scan this project for legacy web patterns. Show me the verified findings and your plan first, then modernize only what I approve.
```

- Free. The code is Apache-2.0 and the guides are CC BY 4.0. Needs Node.js 22 or later.
- The 50% and 90% figures come from Chrome's own eval, not an independent test. The README's eval table lists results per agent and date, so check the eval dashboard below for the current figures.
- The scan only covers part of the catalog (about 20% of the guides, per the skill's own instructions), so a clean scan does not prove your code is modern.
- Anonymous usage telemetry is on by default. To turn it off, add `--telemetry=false` to a command or set `DISABLE_TELEMETRY=1`.
- If you installed it from Claude Code's built-in official marketplace, that copy no longer updates. Uninstall it and use the commands above.
- For plugin updates: open `/plugin`, pick the GoogleChrome marketplace and enable auto update.

Links (page checked 8 Dec 2026, repo link, licence and stars re-checked 15 Dec 2026)

- [README: install, scan, telemetry](https://github.com/GoogleChrome/modern-web-guidance)
- [Chrome's documentation](https://developer.chrome.com/docs/modern-web-guidance)
- [Chrome blog: top 10 things AI gets wrong (11 November 2026)](https://developer.chrome.com/blog/top-10-things-ai-gets-wrong-in-web-dev)
- [Chrome's eval dashboard](https://googlechrome.github.io/modern-web-guidance-src/)
