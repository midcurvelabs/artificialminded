// Count requests by placement, including repeat visits and bots. No visitor IDs.
export function lf31Redirect(medium: "description" | "pinned_comment") {
  const url = new URL("https://www.artificialminded.com/free/edit-videos-with-claude");
  url.search = new URLSearchParams({
    utm_source: "yt",
    utm_medium: medium,
    utm_content: "lf31",
  }).toString();
  url.hash = "lf31-free-video-tools";
  console.info("[lf31-link]", medium);
  return new Response(null, {
    status: 307,
    headers: { Location: url.href, "Cache-Control": "no-store" },
  });
}
