// Some browsers strip UTMs. Count requests to the two public links separately.
// No visitor identifiers. These counts include bots and are not unique downloads.
export function lf39Redirect(medium: "description" | "pinned_comment") {
  const url = new URL("https://www.artificialminded.com/free/edit-videos-with-claude");
  url.search = new URLSearchParams({
    utm_source: "yt",
    utm_medium: medium,
    utm_content: "lf39",
  }).toString();
  url.hash = "lf39-editing-styles";
  console.info("[lf39-link]", medium);
  return new Response(null, {
    status: 307,
    headers: { Location: url.href, "Cache-Control": "no-store" },
  });
}
