import type { MetadataRoute } from "next";

export const dynamic = "force-static";
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://mgnsoftware.github.io/FiestaBrava").replace(/\/+$/, "") + "/";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: new URL(siteUrl).pathname }],
    sitemap: siteUrl + "sitemap.xml",
  };
}
