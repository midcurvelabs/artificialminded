---
id: faceless-phone-harness
title: Let your agent use a real phone, with Phone Harness
summary: A free tool that lets Claude Code or Codex read and tap your phone. Start on a spare one, with a read-only task.
dm_word: SKILLS
added: 2026-12-26
checked: 2026-12-26
---

Phone Harness lets a coding agent scroll, tap, type and read on a real phone. Nothing is installed on the phone itself.

[github.com/phone-harness/phone-harness](https://github.com/phone-harness/phone-harness) by shawn pana. MIT licence.

### Before you connect anything

The agent can read what is on screen and tap controls inside apps you are signed in to. Use a spare phone with no payment methods and no personal accounts, and stay with it. In the [demo](https://github.com/phone-harness/phone-harness#demo) the agent asks before it requests a paid ride. Treat that as one run, not a guarantee.

### Set it up

Send this setup prompt, from the project's README, to Claude Code or Codex on your computer

```prompt
Install or upgrade phone-harness to the latest stable version with uv using Python 3.12, register the skill from `phone-harness skill`, then read https://github.com/phone-harness/phone-harness/blob/main/onboarding.md and walk me through it. Follow https://github.com/phone-harness/phone-harness/blob/main/install.md if setup or connection fails.
```

Then connect the phone yourself.

- **Android**, from macOS, Linux or Windows: adb and USB debugging.
- **iPhone on a Mac**: macOS 15 or later, iOS 18 or later, iPhone Mirroring paired, plus Accessibility and Screen Recording permission. [Apple's requirements](https://support.apple.com/en-us/120421) also ask for a Mac with Apple silicon or a T2 chip, and say iPhone Mirroring is currently unavailable in the European Union.
- **iPhone on Windows or Linux**: possible through BetterMirroring, which the project marks as experimental.

For an iPhone, run `phone-harness doctor ios` to check the connection. Unlocking the iPhone pauses mirroring.

### First test

```prompt
Open Weather. Read the forecast already on the screen. If a permission prompt appears, stop and tell me. Don't change settings, send messages or buy anything.
```

Watch the screen while it runs, and disconnect the phone when you are done. A written instruction cannot stop a mistaken tap.

### What it costs

The tool is free. Your agent still uses your plan or credits. The project also sells hosted cloud phones, which you do not need for your own phone.
