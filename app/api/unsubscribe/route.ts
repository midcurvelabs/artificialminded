import { sendMail } from "@/lib/mail";
import { makeOptout, optout } from "@/lib/unsubscribe";

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 415 });
  const body = await req.json().catch(() => null);
  const fail = (status: number) => Response.json({ ok: false }, { status });
  try {
    if (body?.token !== undefined) {
      return await optout(body.token) ? Response.json({ ok: true }) : fail(400);
    }
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    if (email.length > 254 || !/^[^\s@<>"'&]+@[^\s@<>"'&]+\.[^\s@<>"'&]+$/.test(email)) return fail(400);
    const base = process.env.NEXT_PUBLIC_BASE_URL || new URL(req.url).origin;
    const action = await makeOptout(email, base);
    if (action) {
      await sendMail(email, "Unsubscribe from ArtificialMinded updates",
        `<p><a href="${action.link}">Review and unsubscribe</a> to stop guide updates and occasional notes. The link works for 90 days.</p>
         <p>Your Sprint enquiries will stay on file. If you did not request this, you can ignore this message.</p>`,
        undefined, action.headers);
    }
    return Response.json({ ok: true });
  } catch {
    return fail(503);
  }
}
