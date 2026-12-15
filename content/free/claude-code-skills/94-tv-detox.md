---
id: 94-tv-detox
title: Claude Code cleans up your old Android TV
summary: Two free projects let Claude Code turn off bloatware, ads and sponsored rows on Android TV or Google TV.
short: 94
dm_word: TV
added: 2026-11-01
checked: 2026-12-15
---

Shorts 94 and 102 cover two free projects where Claude Code turns off the bloatware, ads and sponsored rows on your Android TV or Google TV and installs a clean home screen. You turn on one setting on the TV, then give Claude Code one prompt on your laptop.

Pick one

- **tv-detox** if you want the small one: one prompt to paste, nothing to clone. It is the first section below.
- **cleanyourtv** if you want tested lists for your exact model and an Apple TV style home screen. It takes more setup on your laptop.

### tv-detox: makes an old, slow Android TV fast again with one prompt

You turn on developer mode on the TV, then paste one prompt into Claude Code on your laptop, on the same Wi-Fi. Claude connects, lists every app in plain English, and asks before every change. It turns off bloatware, ads and sponsored rows, and installs a tiny home screen with your apps, your HDMI inputs and a clock. Apps are turned off, never deleted, and there is an undo script.

[github.com/Ansub/tv-detox](https://github.com/Ansub/tv-detox) by Ansub. MIT licence. About 2,500 stars (checked 15 Dec 2026).

Step 1, on the TV

```text
Settings, Device Preferences, About: press Build 7 times.
Then turn on USB debugging in Developer options.
```

Step 2, paste this into Claude Code on your laptop

```prompt
Help me clean up my Android TV and make it faster.
My TV is a <brand and model>.

1. Before you change anything, tell me in plain words:
   this turns off system apps, and that has some risk.
   A few TVs got stuck at the logo or kept restarting,
   and you're an AI, so you can make mistakes. undo.sh
   and your undo list turn everything back on. Ask me to
   confirm I want to go ahead.
2. Connect to my TV over Wi-Fi. Walk me through anything
   I need to tap on the TV.
3. Before changing anything, list every app in plain English:
   safe to turn off, needed by the TV, and apps I use.
   Check free memory.
4. Ask me before every change. Turn apps off instead of
   deleting them. Keep a list of what you changed and how
   to undo it.
5. Never turn off: Google Play services
   (com.google.android.gms), Google Play, Settings,
   System UI, setup apps, the keyboard, Bluetooth, my HDMI
   inputs, the TV's input and tuner framework, or anything
   else the TV needs to start. On Google TV or Chromecast,
   also never turn off Google TV's home screen
   (com.google.android.apps.tv.launcherx). If you're not
   sure, leave it on.
6. Install the home screen: download
   https://github.com/Ansub/tv-detox and run its
   install.sh with my TV and these apps: <your apps>.
7. Turn off animations and make the TV sleep after 5
   minutes. Then check the model name and ask me if the TV
   is OLED. Keep the screensaver on unless I say it's not
   OLED.
8. Wait 30 seconds after the last change, then restart the
   TV once and check it starts up normally before you say
   you're done. Show me free memory before
   and after.
9. Once everything is checked, remind me to turn off USB,
   Network and Wireless debugging (or Developer options)
   on the TV. Left on, other devices on my network can ask
   to control it. I only turn it back on for undo.sh or
   updates.
```

- Free, MIT licence.
- Works on Android TV and Google TV. Not Roku, Samsung or LG.
- At your own risk. It turns off system apps, and a few TVs got stuck at the logo or kept restarting. On Google TV, never turn off the TV's own home screen.
- Keep the screensaver on if you have an OLED TV.
- Turn debugging off again when it is done. The README has a Help section for pairing newer Google TVs.

### cleanyourtv: tested lists for 549 TV models and an Apple TV style home screen

You clone the repo, open it in Claude Code and paste its prompt with your TV model. Claude backs up the TV first, turns off the maker's telemetry, ad services and preloaded apps, then builds and installs a small home screen. It asks before touching anything you might use and checks each step with screenshots from the TV. The repo says it takes about fifteen minutes. Nothing is uninstalled, and one command puts it all back.

[github.com/Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) by Gathin23. MIT licence. About 64,900 stars (checked 15 Dec 2026). The count of tested models comes from the README's own card: when I first wrote this guide on 4 Nov 2026 it said 433, and on 15 Dec 2026 it says 549.

Step 1, on the TV

```text
Settings, Device Preferences, About: press OK on Build 7 times.
Then go back, open Developer options and turn on USB debugging.
If you see Network or ADB debugging, turn that on too.
```

Step 2, on your laptop

```bash
git clone https://github.com/Gathin23/cleanyourtv
```

Step 3: open that folder in Claude Code, paste [PROMPT.md](https://github.com/Gathin23/cleanyourtv/blob/main/PROMPT.md) and fill in your TV model. Accept "Allow USB debugging?" on the TV, then answer its questions about your apps.

Undo it, from the repo folder

```bash
TV_HOST=<your TV's IP> tools/restore.sh examples/<your tv>/debloat.txt

# On Google TV, add the stock home screen:
TV_HOST=<your TV's IP> tools/restore.sh examples/<your tv>/debloat.txt com.google.android.apps.tv.launcherx
```

- Free, MIT licence.
- Works on Android TV and Google TV. Not Roku, Samsung, LG, Vizio or Hisense VIDAA. On Fire TV only the cleanup works, not the home screen.
- Your laptop needs to be on the same Wi-Fi, with Python 3, a JDK from 17 to 22 and Android SDK 34. Claude uses them to build the home screen.
- At your own risk, and it may affect your warranty. The risk is turning off something the TV leans on. The TV's own Settings, Apps page can turn apps back on, and if it no longer starts that far, a factory reset is usually the way back.
- Keep the list it applied: the undo command needs it. The home screen stays installed after an undo, so remove it in Settings, Apps if you want it gone.
- The prompt closes debugging when it is done. Check it is off on the TV.
- Only the repo and cleanyour.tv are official. The project has no app in any app store.

### Use it well

- Only use these on an Android TV or Google TV. They do not work on Roku, Samsung or LG.
- Read the warnings first. Both turn off system apps, and that has real risk.
- Let Claude ask before every change, and say no when you are unsure.
- Keep the undo list until the TV has run normally for a few days.
- Turn debugging off on the TV when it is done.

### Sources

tv-detox first checked 30 Oct 2026, cleanyourtv first checked 4 Nov 2026. Both repo links, licences and star counts re-checked on 15 Dec 2026.

- [tv-detox on GitHub](https://github.com/Ansub/tv-detox)
- [cleanyourtv on GitHub](https://github.com/Gathin23/cleanyourtv)
