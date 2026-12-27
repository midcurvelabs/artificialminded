import { lf31Redirect } from "@/lib/lf31";

export const dynamic = "force-dynamic";

export function GET() {
  return lf31Redirect("pinned_comment");
}
