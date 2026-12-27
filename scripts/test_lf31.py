"""Run with python3 scripts/test_lf31.py. No network or edits to the real guide."""
import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError

import lf31_embed as lf


class GuideTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        guide = Path(folder.name) / "copy.md"
        self.original = "---\nid: lf31-free-video-tools\nlf: 31\nno_prompt: true\n---\n\nOriginal content\n"
        guide.write_text(self.original)
        self.vid = "abcdefghijk"
        for name, val in [("GUIDE", guide), ("EXPECTED", hashlib.sha256(self.vid.encode()).hexdigest())]:
            change = patch.object(lf, name, val)
            change.start()
            self.addCleanup(change.stop)
        self.feed = f"""<feed xmlns="{lf.NS['atom']}" xmlns:yt="{lf.NS['yt']}">
        <entry><yt:channelId>{lf.CHANNEL}</yt:channelId><yt:videoId>otherVid123</yt:videoId></entry>
        <entry><yt:channelId>{lf.CHANNEL}</yt:channelId><yt:videoId>{self.vid}</yt:videoId></entry></feed>"""
        self.embed = json.dumps(dict(provider_name="YouTube", type="video", title="Actual video title",
                                     html=f'<iframe src="https://www.youtube.com/embed/{self.vid}?feature=oembed"></iframe>'))

    def test_not_public_or_different_channel(self):
        for feed in [self.feed.replace(self.vid, "otherVid456"), self.feed.replace(lf.CHANNEL, "another", 2).replace("another", lf.CHANNEL, 1)]:
            with patch.object(lf, "fetch", return_value=feed) as fetch:
                self.assertEqual(lf.decide(True), "waiting")
                self.assertEqual(fetch.call_count, 1)
                self.assertEqual(lf.GUIDE.read_text(), self.original)

    def test_not_embeddable_or_different_video(self):
        for result in [HTTPError("", 403, "private", {}, None), self.embed.replace(self.vid, "otherVid123")]:
            with patch.object(lf, "fetch", side_effect=[self.feed, result]):
                self.assertEqual(lf.decide(True), "waiting")
                self.assertEqual(lf.GUIDE.read_text(), self.original)

    def test_release_and_retry(self):
        with patch.object(lf, "fetch", side_effect=[self.feed, self.embed] * 2):
            self.assertEqual(lf.decide(), "ready")
            self.assertEqual(lf.GUIDE.read_text(), self.original)
            self.assertEqual(lf.decide(True), "ready")
            expected = self.original.replace("lf: 31\n", f"lf: 31\nvideo: {self.vid}\nvideo_title: Actual video title\n")
            self.assertEqual(lf.GUIDE.read_text(), expected)
            self.assertEqual(lf.decide(True), "present")
            self.assertEqual(lf.GUIDE.read_text(), expected)
        html = f'<section id="{lf.SECTION}"><button class="fr-video fr-video-off" style="background-image:url(https://i.ytimg.com/vi/{self.vid}/hqdefault.jpg)"></button></section>'.encode()
        with patch.object(lf, "fetch", side_effect=[html, html, self.embed]):
            self.assertTrue(lf.deployed(self.vid))
        with patch.object(lf, "fetch", side_effect=[html, b"<section></section>"]):
            self.assertFalse(lf.deployed(self.vid))

    def test_never_replace_another_embed(self):
        lf.GUIDE.write_text(self.original.replace("lf: 31", "lf: 31\nvideo: otherVid123"))
        with self.assertRaises(ValueError):
            lf.decide(True)


if __name__ == "__main__":
    unittest.main()
