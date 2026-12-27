"""Attach public RikGPT long-forms to existing guide sections. No YouTube credentials."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import time
import xml.etree.ElementTree as ET
from collections import defaultdict
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import Request, urlopen

CHANNEL = "UCEPP6jyFI6zqACtn6O0g9ow"
# Forward-only rollout. Do not silently backfill historical guides.
START = datetime.fromisoformat("2026-12-27T12:44:06+00:00")
ROOT = Path("content/free")
NS = {"atom": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015",
      "media": "http://search.yahoo.com/mrss/"}
VIDEO = re.compile(r"[a-zA-Z0-9_-]{11}")


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def opening(description):
    text = " ".join(description.split())[:160]
    return digest(text) if len(text) == 160 else None


@dataclass(frozen=True)
class Guide:
    path: Path
    number: int
    video: str
    upload: str
    intro: str
    legacy: bool = False

    @property
    def label(self):
        return f"lf{self.number:02d}"


def guides():
    result = {}
    for path in sorted(ROOT.glob("*/lf*.md")):
        front, sep, _ = path.read_text().partition("\n---\n")
        if not sep or path.is_symlink() or path.parent.is_symlink():
            raise ValueError(f"Unexpected file shape: {path}")
        fields = {}
        for key, value in re.findall(r"^([a-z0-9_]+):[ \t]*(.*)$", front, re.M):
            if key in fields:
                raise ValueError(f"Duplicate {key} in {path}")
            fields[key] = value.strip().strip('"')
        if "lf" not in fields:
            continue
        n = int(fields["lf"])
        if (n in result or fields.get("id") != path.stem
                or not re.fullmatch(fr"lf{n:02d}-[a-z0-9-]+", path.stem)
                or not re.fullmatch("[a-z0-9-]+", path.parent.name)):
            raise ValueError(f"Ambiguous guide: {path}")
        if ("video" in fields or "video_title" in fields) and not (
                VIDEO.fullmatch(fields.get("video", "")) and fields.get("video_title")):
            raise ValueError(f"Incomplete player: {path}")
        guide = Guide(path, n, fields.get("video", ""), fields.get("upload_sha256", ""),
                      fields.get("opening_sha256", ""), fields["added"] < START.date().isoformat())
        if guide.upload and guide.video and guide.upload != digest(guide.video):
            raise ValueError(f"Existing video conflicts with upload: {path}")
        result[n] = guide
    return result


def update(g, fields):
    front, _, body = g.path.read_text().partition("\n---\n")
    for key, value in fields.items():
        if not value or len(value.splitlines()) != 1 or value == "|":
            raise ValueError(f"Invalid {key} for {g.label}")
        front = re.sub(fr"^{key}:.*\n?", "", front, flags=re.M).rstrip("\n")
        front += f"\n{key}: {value}"
    g.path.write_text(front + "\n---\n" + body)


def register(pack, vid=None):
    if (pack.get("project"), pack.get("kind")) != ("rikgpt", "longform") or not re.fullmatch(
            r"lf\d{1,3}", pack.get("id", "")):
        raise ValueError("Expected a RikGPT long-form packaging file")
    g = guides()[int(pack["id"][2:])]
    if g.video:
        raise ValueError("Guide already has a video")
    fields = {}
    if vid:
        if not VIDEO.fullmatch(vid) or (g.upload and g.upload != digest(vid)):
            raise ValueError("Invalid or conflicting upload")
        fields["upload_sha256"] = digest(vid)
    intro = opening(pack["description"])
    if intro:
        fields["opening_sha256"] = intro
    if not fields:
        raise ValueError("Provide the upload ID or a complete description")
    update(g, fields)
    print(f"{g.label}: prepared matching metadata in {g.path}. No video URL added.")


def fetch(url):
    request = Request(url, headers={"User-Agent": "ArtificialMinded-GuideCheck/2.0", "Cache-Control": "no-cache"})
    with urlopen(request, timeout=16) as response:
        return response.read(4_000_000)


@dataclass(frozen=True)
class Upload:
    video: str
    published: datetime
    description: str


def public_uploads():
    data = fetch(f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}")
    entries = ET.fromstring(data).findall("atom:entry", NS)
    if not any(e.findtext("yt:channelId", "", NS) == CHANNEL for e in entries):
        raise RuntimeError("YouTube returned no channel entries. Retry without publishing.")
    result = []
    for e in entries:
        vid = e.findtext("yt:videoId", "", NS)
        if e.findtext("yt:channelId", "", NS) != CHANNEL or not VIDEO.fullmatch(vid):
            continue
        link = e.find("atom:link[@rel='alternate']", NS)
        url = urlsplit(link.get("href", "") if link is not None else "")
        if url.hostname != "www.youtube.com" or url.path != "/watch" or parse_qs(url.query).get("v") != [vid]:
            continue  # Exclude /shorts/, live links and mismatched entries.
        published = datetime.fromisoformat(e.findtext("atom:published", "", NS).replace("Z", "+00:00"))
        result.append(Upload(vid, published, e.findtext("media:group/media:description", "", NS)))
    return result


def links(text):
    numbers = set()
    for raw in re.findall(r"https?://[^\s<>]+", text):
        try:
            url = urlsplit(raw.rstrip(".,;:!?)]}"))
        except ValueError:
            continue
        if url.hostname not in ("artificialminded.com", "www.artificialminded.com"):
            continue
        match = re.fullmatch(r"/lf(\d{1,3})(?:-pin)?/?", url.path)
        if not match and url.path.startswith("/free/"):
            match = re.fullmatch(r"lf(\d{1,3})-[a-z0-9-]+", url.fragment)
        if match:
            numbers.add(int(match[1]))
    return numbers


def pending(g):
    return not g.video and (not g.legacy or bool(g.upload or g.intro))


def candidates(index, uploads):
    """Match by exact upload first. Do not guess from titles, order or partial URLs."""
    used = {g.video for g in index.values() if g.video}
    todo = [g for g in index.values() if pending(g)]
    possible = defaultdict(set)
    for u in uploads:
        if u.video in used:
            continue
        matches = [g for g in todo if g.upload == digest(u.video)]
        if not matches:
            # Scheduled uploads may retain an earlier timestamp. An exact ID above is enough.
            if u.published < START:
                continue
            refs, intro = links(u.description), opening(u.description)
            intros = {g.number for g in index.values() if g.intro and g.intro == intro}
            if refs and intros and not refs.intersection(intros):
                print("Description and guide links disagree. Skipping this upload.")
                continue
            numbers = refs.intersection(intros) if refs and intros else refs or intros
            if len(numbers) == 1:
                matches = [g for g in todo if not g.upload and g.number in numbers]
        if len(matches) == 1:
            possible[matches[0]].add(u.video)
        elif len(matches) > 1:
            print("Ambiguous guide match. Skipping this upload.")
    for g, ids in possible.items():
        if len(ids) == 1:
            yield g, next(iter(ids))
        else:
            print(f"{g.label}: multiple uploads matched. Waiting for an exact upload ID.")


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
    return " ".join(info["title"].replace("\u2014", " - ").split()) or None


def decide(apply=False):
    index = guides()
    if not any(map(pending, index.values())):
        print("No pending guide releases.")
        return []
    ready = []
    for g, vid in candidates(index, public_uploads()):
        title = playable_title(vid)
        if not title:
            print(f"{g.label}: waiting for YouTube to allow embedding.")
            continue
        if apply:
            update(g, {"video": vid, "video_title": title})
        ready.append(g.label)
    print("Matching public videos:", ", ".join(ready) or "none")
    return ready


def deployed(g):
    site = "https://www.artificialminded.com"
    paths = [f"{site}/free/{g.path.parent.name}"]
    config = Path("next.config.mjs")
    redirects = config.read_text() if config.is_file() else ""
    for suffix in ("", "-pin"):
        slug = g.label + suffix
        if (Path("app") / slug / "route.ts").is_file() or f'source: "/{slug}"' in redirects:
            paths.append("https://artificialminded.com/" + slug)
    for url in paths:
        body = fetch(url).decode()
        block = body.partition(f'<section id="{g.path.stem}"')[2].partition("</section>")[0]
        if f"i.ytimg.com/vi/{g.video}/" not in block or 'class="fr-video fr-video-off"' not in block:
            return False
    return bool(playable_title(g.video))


def verify(labels):
    selected = [g for g in guides().values() if g.label in labels and g.video]
    if not labels or len(selected) != len(labels):
        raise ValueError("Expected a verified guide for every update")
    for attempt in range(12):
        if attempt:
            time.sleep(20)
        for g in selected.copy():
            try:
                if deployed(g):
                    print(f"{g.label}: verified public guide player and YouTube oEmbed.")
                    selected.remove(g)
            except (URLError, TimeoutError):
                continue
        if not selected:
            return
    raise RuntimeError(f"Check production for {[g.label for g in selected]}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="mode", required=True)
    for mode in ("check", "apply", "test-feed"):
        commands.add_parser(mode)
    prep = commands.add_parser("register")
    prep.add_argument("pack", type=Path)
    prep.add_argument("--video-id")
    check = commands.add_parser("verify")
    check.add_argument("labels", nargs="+")
    args = parser.parse_args()
    if args.mode == "register":
        register(json.loads(args.pack.read_text()), args.video_id)
    elif args.mode == "verify":
        verify(args.labels)
    elif args.mode == "test-feed":
        if not any(playable_title(u.video) for u in public_uploads()):
            raise RuntimeError("No working public control player")
        print("Verified the public feed and a RikGPT long-form player.")
    else:
        ready = decide(apply=args.mode == "apply")
        if os.getenv("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"], "a") as out:
                print(f"labels={' '.join(ready)}", file=out)


if __name__ == "__main__":
    main()
