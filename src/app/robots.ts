import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const admin = (process.env.ADMIN_PATH || "admin-la-fiesta").replace(/^\/+|\/+$/g, "");
  const path = new URL(siteUrl).pathname + admin;
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [path, path + "/"] }],
    sitemap: siteUrl + "sitemap.xml",
  };
}
