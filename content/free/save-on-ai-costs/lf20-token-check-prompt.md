---
id: lf20-token-check-prompt
title: Find where your Claude tokens go with one prompt, before you pay for a bigger plan
summary: The token check prompt from my LF20 video: it reads your own sessions and tells you what to cut. Read only.
lf: 20
video: OJMyY2u6xN0
video_title: I Cut My Claude Plan in Half ($170/mo AI Setup)
related: 140-tokeneconomizer, opus-vs-sonnet-cost, 74-five-github-tools
added: 2026-12-17
checked: 2026-12-17
---

If you hit your limit every week, do not upgrade first. Ask your AI where the tokens go. This is the prompt I used on my own setup before I moved from the $200 plan to the $100 plan and a four-plan stack.

Paste it into Claude Code (it reads your local session history), or into your own AI if it can see your sessions. It only reads. It shows you everything first and waits for your OK before it changes anything.

```prompt
Analyze my AI usage over the past 3 months and show me where my tokens go.

Read my local session history, settings, instruction files and connected tools (MCPs and connectors). Only read. Don't change or delete anything. If you can't see some of it, say so and don't guess.

Tell me:
1. What am I spending tokens on? Split it by project, type of task and model.
2. How many tokens does every new prompt start with, before I type a word? List what fills that space, biggest first.
3. Which tools and connectors load every time, but did I hardly use?
4. Where did I use the most expensive model for work a cheaper one could do?
5. What do I ask again and again? Show the top 10, with how often.

Then give me the 5 changes that save the most, in order. For each: what to change, what it saves, and what I could lose. Mark every number as measured or estimated.

Last, turn the repeated requests into short instructions I can reuse. Show me everything first and wait for my OK before you change anything.
```

### What to look for in the report

- **What fills every new prompt.** In my setup, every prompt started with about 150,000 tokens, because of MCPs, connectors and other things that loaded every time. That is my number from my setup, not a general one. Yours will differ, which is why you run the check.
- **Tools you load but barely use.** Remove or turn off what you did not touch.
- **The expensive model on cheap work.** In my case I was using the biggest models as my main drivers and hardly touched Sonnet.
- **What you ask again and again.** The last paragraph of the prompt turns these into short instructions you can reuse. Once the report exists, you can also ask Claude to turn it into an instruction prompt for your whole setup.

### Keep reading

The plugin that prunes unused tools for you is in [TokenEconomizer](/free/claude-code-skills#140-tokeneconomizer). When to pick which model is in [Opus vs Sonnet cost](/free/claude-code-skills#opus-vs-sonnet-cost). The app I use to see every subscription in one place is in [five GitHub tools](/free/claude-code-skills#74-five-github-tools).
