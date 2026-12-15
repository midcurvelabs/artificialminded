import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/free";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/result/", "/for/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
