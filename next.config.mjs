/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Unlisted client pages: plain HTML in public/for, served at a clean URL and kept out of search.
  async rewrites() {
    return [{ source: "/for/crypto-saving-expert", destination: "/for/crypto-saving-expert.html" }];
  },
  // Short links for YouTube descriptions (Rik, 17 Dec 2026): one /lfNN per long-form video, to that video's hub section
  // with the UTMs, so the description shows a short link and tracking stays the same. 307, so a target can change later.
  async redirects() {
    const yt = (lf, path, section, medium = "description") =>
      `https://www.artificialminded.com/free/${path}?utm_source=yt&utm_medium=${medium}&utm_content=${lf}#${section}`;
    return [
      { source: "/lf08", destination: yt("lf08", "edit-videos-with-claude", "lf08-brief-and-critic"), permanent: false },
      { source: "/lf09", destination: yt("lf09", "edit-videos-with-claude", "lf09-claude-edit-system"), permanent: false },
      { source: "/lf10", destination: yt("lf10", "ai-agents-that-run-the-work", "lf10-three-grok-bot-prompts"), permanent: false },
      { source: "/lf11", destination: yt("lf11", "ai-agents-that-run-the-work", "lf11-content-os-tour"), permanent: false },
      { source: "/lf20", destination: yt("lf20", "save-on-ai-costs", "lf20-token-check-prompt"), permanent: false },
      { source: "/lf24", destination: yt("lf24", "edit-videos-with-claude", "lf24-motion-repos-blind-test"), permanent: false },
      { source: "/lf25", destination: yt("lf25", "claude-code-skills", "lf25-thumbnail-skill"), permanent: false },
      { source: "/lf35", destination: yt("lf35", "claude-code-skills", "lf35-astra-vs-opus-motion-repos"), permanent: false },
      { source: "/lf36", destination: yt("lf36", "claude-code-skills", "lf36-opus-56-vs-55-sonnet-design-test"), permanent: false },
      { source: "/lf39", destination: yt("lf39", "edit-videos-with-claude", "lf39-editing-styles"), permanent: false },
      { source: "/lf39-pin", destination: yt("lf39", "edit-videos-with-claude", "lf39-editing-styles", "pinned_comment"), permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/for/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
