"""Run with python3 -B scripts/test_guide_embeds.py. No network or edits to real guides."""
import json
import tempfile
import unittest
from datetime import timedelta
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError

import guide_embeds as hub


FIRST, SECOND = "abcdefghijk", "12345678901"
INTRO = "I use a distinct introduction for this test. " * 5
URL = "https://artificialminded.com/lf42"


def upload(vid=FIRST, text=URL, when=hub.START):
    return hub.Upload(vid, when, text)


def player(vid=FIRST):
    return json.dumps(dict(provider_name="YouTube", type="video", title="The current title",
                           html=f'<iframe src="https://www.youtube.com/embed/{vid}?feature=oembed"></iframe>'))


class GuideTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        root = patch.object(hub, "ROOT", Path(folder.name))
        root.start()
        self.addCleanup(root.stop)
        self.file = self.guide(42)
        self.pack = dict(project="rikgpt", kind="longform", id="lf42", description=INTRO)

    def guide(self, n, extra="", pillar="video", added="2027-01-03"):
        path = hub.ROOT / pillar / f"lf{n:02d}-test.md"
        path.parent.mkdir(exist_ok=True)
        path.write_text(f"---\nid: {path.stem}\nlf: {n}\nadded: {added}\n{extra}---\n\nOriginal content\n")
        return path

    def choose(self, *videos):
        return [(g.number, vid) for g, vid in hub.candidates(hub.guides(), videos)]

    def test_feed_excludes_shorts_other_channels_and_mismatches(self):
        def entry(channel, path):
            return f"""<entry><yt:channelId>{channel}</yt:channelId><yt:videoId>{FIRST}</yt:videoId>
            <published>2026-12-27T12:44:06Z</published>
            <link rel="alternate" href="https://www.youtube.com/{path}"/>
            <media:group><media:description>{URL}</media:description></media:group></entry>"""
        feed = f"""<feed xmlns="{hub.NS['atom']}" xmlns:yt="{hub.NS['yt']}" xmlns:media="{hub.NS['media']}">
          {entry(hub.CHANNEL, 'shorts/' + FIRST)}
          {entry(hub.CHANNEL, 'watch?v=' + SECOND)}
          {entry('OtherChannel', 'watch?v=' + FIRST)}
          {entry(hub.CHANNEL, 'watch?v=' + FIRST)}</feed>"""
        with patch.object(hub, "fetch", return_value=feed):
            self.assertEqual(hub.public_uploads(), [upload()])

    def test_url_boundaries(self):
        for url in (URL, URL+"-pin.", URL+"?utm_source=yt", "https://www.artificialminded.com/free/video#lf42-test"):
            self.assertEqual(self.choose(upload(text=url)), [(42, FIRST)])
        for url in (URL+"0", URL+"/other", URL+"-bogus", URL+" "+URL+"0", URL.replace(".com", ".com.bad.example"), "The current title"):
            self.assertFalse(self.choose(upload(text=url)))

    def test_registration_survives_title_and_whitespace_changes(self):
        hub.register(self.pack)
        self.assertEqual(self.choose(upload(text=INTRO.replace(" ", "   "))), [(42, FIRST)])
        self.assertEqual(self.choose(upload(text=URL)), [(42, FIRST)])
        self.assertFalse(self.choose(upload(text=INTRO+" https://artificialminded.com/lf43")))
        self.assertNotIn(INTRO, self.file.read_text())

    def test_exact_upload_takes_precedence_and_stays_private(self):
        hub.register(self.pack, FIRST)
        self.assertNotIn(FIRST, self.file.read_text())
        self.assertEqual(self.choose(upload(when=hub.START-timedelta(days=1))), [(42, FIRST)])
        self.assertFalse(self.choose(upload(SECOND, INTRO+URL)))
        self.assertEqual(self.choose(upload(text="Changed everything")), [(42, FIRST)])
        with self.assertRaises(ValueError):
            hub.register(self.pack, SECOND)

    def test_collisions_and_historical_uploads(self):
        self.assertFalse(self.choose(upload(), upload(SECOND)))
        self.assertFalse(self.choose(upload(when=hub.START-timedelta(days=1))))
        self.guide(42, added="2026-12-10")
        self.assertFalse(self.choose(upload()))
        self.guide(42, pillar="other")
        with self.assertRaises(ValueError):
            hub.guides()

    def test_preserve_existing_and_incomplete_embeds(self):
        self.guide(43, f"video: {FIRST}\nvideo_title: Other\n")
        self.assertFalse(self.choose(upload()))
        self.assertFalse(self.choose(upload(SECOND, "https://artificialminded.com/lf43")))
        self.guide(44, "video_title: Orphan\n")
        with self.assertRaises(ValueError):
            hub.guides()

    def test_do_not_match_podcasts_or_shorts(self):
        for changed in [dict(project="gmp"), dict(kind="short"), dict(id="ep42")]:
            with self.assertRaises(ValueError):
                hub.register({**self.pack, **changed})

    def test_not_embeddable_or_different_player(self):
        before = self.file.read_bytes()
        for result in [HTTPError("", 403, "private", {}, None), player(SECOND)]:
            with patch.object(hub, "public_uploads", return_value=[upload()]), patch.object(hub, "fetch", side_effect=[result]):
                self.assertEqual(hub.decide(True), [])
                self.assertEqual(self.file.read_bytes(), before)

    def test_multiple_pillars_and_idempotence(self):
        other = self.guide(100, pillar="other")
        videos = [upload(), upload(SECOND, "https://artificialminded.com/lf100")]
        with patch.object(hub, "public_uploads", return_value=videos), patch.object(hub, "fetch", side_effect=[player(),player(SECOND)]*2):
            self.assertEqual(hub.decide(), ["lf42", "lf100"])
            self.assertNotIn("video:", self.file.read_text())
            self.assertEqual(hub.decide(True), ["lf42", "lf100"])
            self.assertIn(f"video: {SECOND}\nvideo_title: The current title\n---\n\nOriginal content", other.read_text())
            self.assertEqual(hub.decide(True), [])
            self.assertEqual(self.file.read_text().count("video:"), 1)

    def test_verify_requires_player_in_correct_section(self):
        self.guide(42, f"video: {FIRST}\nvideo_title: One\n")
        guide = hub.guides()[42]
        html = f'<section id="{guide.path.stem}"><button class="fr-video fr-video-off" style="background-image:url(https://i.ytimg.com/vi/{FIRST}/hqdefault.jpg)"></button></section>'.encode()
        with patch.object(hub, "fetch", side_effect=[html, player()]):
            self.assertTrue(hub.deployed(guide))
        with patch.object(hub, "fetch", return_value=html.replace(b"lf42", b"lf40")):
            self.assertFalse(hub.deployed(guide))


if __name__ == "__main__":
    unittest.main()
