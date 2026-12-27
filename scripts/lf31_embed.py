"""Embed LF31 only after YouTube lists the exact upload publicly and allows playback."""
from __future__ import annotations

import hashlib
import json
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

CHANNEL = "UCEPP6jyFI6zqACtn6O0g9ow"
# Match the upload without putting its private URL into the public repo.
EXPECTED = "2047d5678f5ed677cdd41f656c8d91d992ab659d9600588dfa2d52dc94a65f44"
SECTION = "lf31-free-video-tools"
GUIDE = Path(f"content/free/edit-videos-with-claude/{SECTION}.md")
NS = {"atom": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def matches(vid):
    return bool(re.fullmatch(r"[a-zA-Z0-9_-]{11}", vid)) and hashlib.sha256(vid.encode()).hexdigest() == EXPECTED


def fetch(url):
    request = Request(url, headers={"User-Agent": "ArtificialMinded-GuideCheck/1.0", "Cache-Control": "no-cache"})
    with urlopen(request, timeout=16) as response:
        return response.read(4_000_000)


def public_uploads():
    data = fetch(f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}")
    root = ET.fromstring(data)
    ids = [e.findtext("yt:videoId", "", NS) for e in root.findall("atom:entry", NS)
           if e.findtext("yt:channelId", "", NS) == CHANNEL]
    if not ids:
        raise RuntimeError("YouTube returned no channel entries. Retry without publishing.")
    return ids


def playable_title(vid):
    query = urlencode({"url": f"https://www.youtube.com/watch?v={vid}", "format": "json"})
    try:
        info = json.loads(fetch(f"https://www.youtube.com/oembed?{query}"))
    except HTTPError as exc:
        if exc.code in (400, 401, 403, 404):
            return None
        raise
    if info.get("provider_name") != "YouTube" or info.get("type") != "video":
        return None
    if not re.search(r'https://www\.youtube\.com/embed/' + re.escape(vid) + r'[?"]', info.get("html", "")):
        return None
    return " ".join(info["title"].split()) or None


def current_id(text):
    front, sep, _ = text.partition("\n---\n")
    if not sep or not front.startswith("---\n") or not {f"id: {SECTION}", "lf: 31"} <= set(front.splitlines()):
        raise ValueError("Unexpected LF31 guide format")
    ids = re.findall(r"^video:\s*(\S+)$", front, re.M)
    if ids and (len(ids) != 1 or not matches(ids[0]) or "\nvideo_title: " not in front):
        raise ValueError("Existing embed conflicts with LF31. Leave it untouched.")
    if not ids and re.search(r"^video(_title)?:", front, re.M):
        raise ValueError("Incomplete embed. Leave it untouched.")
    return ids[0] if ids else None


def insert(text, vid, title):
    if current_id(text):
        return text
    if not matches(vid) or not title or len(title.splitlines()) != 1:
        raise ValueError("Only a verified LF31 video and single-line title are allowed")
    return text.replace("\nlf: 31\n", f"\nlf: 31\nvideo: {vid}\nvideo_title: {title}\n", 1)


def decide(apply=False):
    text = GUIDE.read_text()
    if current_id(text):
        print("LF31 is already configured. Verify production without another commit.")
        return "present"
    vid = next((v for v in public_uploads() if matches(v)), None)
    if not vid:
        print("LF31 is absent from the public RikGPT feed. Guide unchanged.")
        return "waiting"
    title = playable_title(vid)
    if not title:
        print("YouTube does not offer the player yet. Guide unchanged.")
        return "waiting"
    proposed = insert(text, vid, title)
    if apply:
        GUIDE.write_text(proposed)
    return "ready"


def deployed(vid):
    for slug in ("lf31", "lf31-pin"):
        body = fetch("https://artificialminded.com/" + slug).decode()
        block = body.partition(f'<section id="{SECTION}"')[2].partition("</section>")[0]
        if f"i.ytimg.com/vi/{vid}/" not in block or 'class="fr-video fr-video-off"' not in block:
            return False
    return bool(playable_title(vid))


def verify():
    vid = current_id(GUIDE.read_text())
    if not vid:
        raise RuntimeError("No LF31 embed to verify")
    for attempt in range(12):
        if attempt:
            time.sleep(20)
        try:
            if deployed(vid):
                print("Verified the live LF31 player on both guide links and YouTube oEmbed.")
                return
        except (URLError, TimeoutError):
            pass
    raise RuntimeError("The live guide did not verify. Keep the next check enabled.")


if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "verify":
        verify()
    elif mode in ("check", "apply"):
        state = decide(apply=mode == "apply")
        print("LF31 status:", state)
        if os.getenv("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"], "a") as out:
                print(f"state={state}", file=out)
    elif mode == "test-feed":
        ids = public_uploads()
        if not any(playable_title(v) for v in ids[:4]):
            raise RuntimeError("No working public control player")
        print("RikGPT public feed and public control player verified.")
    else:
        raise SystemExit("Expected check, apply, verify or test-feed")
