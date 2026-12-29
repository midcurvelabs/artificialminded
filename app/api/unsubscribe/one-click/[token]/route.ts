import { optout } from "@/lib/unsubscribe";

type Context = { params: Promise<{ token: string }> };

// Link previews cannot change preferences. Keep the token out of the landing page request.
export async function GET(req: Request, ctx: Context) {
  const { token } = await ctx.params;
  const target = new URL("/unsubscribe", req.url);
  if (/^[a-f0-9]{64}$/.test(token)) target.hash = "confirm=" + token;
  return new Response(null, { status: 303, headers: {
    location: target.href, "cache-control": "no-store", "referrer-policy": "no-referrer",
  } });
}

export async function POST(req: Request, ctx: Context) {
  const form = await req.formData().catch(() => null);
  if (form?.get("List-Unsubscribe") !== "One-Click") return new Response(null, { status: 400 });
  try {
    const ok = await optout((await ctx.params).token);
    return new Response(null, { status: ok ? 200 : 400 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
