const base = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://mgnsoftware.github.io/FiestaBrava/";
export const siteUrl = base.replace(/\/+$/, "") + "/";
