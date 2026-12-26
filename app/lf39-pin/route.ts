import { lf39Redirect } from "@/lib/lf39";

export const dynamic = "force-dynamic";

export function GET() {
  return lf39Redirect("pinned_comment");
}
