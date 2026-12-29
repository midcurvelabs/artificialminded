import { createHash, randomBytes } from "node:crypto";
import { optoutOperation } from "./store";

export async function makeOptout(email: string, base: string) {
  const token = randomBytes(32).toString("hex");
  const issued = await optoutOperation("issue_optout", {
    target_email: email,
    digest_hex: createHash("sha256").update(token).digest("hex"),
  });
  if (!issued) return null;
  return {
    link: `${base}/unsubscribe#confirm=${token}`,
    headers: {
      "List-Unsubscribe": `<${base}/api/unsubscribe/one-click/${token}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

export async function optout(token: unknown) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) return false;
  return optoutOperation("confirm_optout", { confirmation: token });
}
