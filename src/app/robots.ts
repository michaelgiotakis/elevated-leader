import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { DIAGNOSTIC_URL, SITE_URL } from "@/lib/site";

// One project serves both hosts, so each gets its own robots.txt and sitemap.
// Pages that must stay out of search (/m, results links, unsubscribe) carry noindex.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host") ?? "";
  const base = host.startsWith("diagnostic.") ? DIAGNOSTIC_URL : SITE_URL;
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
