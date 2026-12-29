import { NextResponse } from "next/server";
import { confirmDeletion } from "@/lib/store";

// Require an explicit action. Email scanners must not erase data by opening a link.
export async function POST(req: Request) {
  const url = new URL(req.url);
  const form = await req.formData().catch(() => null);
  const token = form?.get("token");
  let status = "invalid";
  if (typeof token === "string" && /^[a-f0-9]{64}$/.test(token)) {
    try {
      status = (await confirmDeletion(token)) ? "done" : "invalid";
    } catch {
      console.error("[delete-my-data/confirm]");
      status = "error";
    }
  }
  return NextResponse.redirect(new URL(`/delete-my-data?status=${status}`, url.origin), 303);
}
