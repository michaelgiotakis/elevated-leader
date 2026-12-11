import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { DIAGNOSTIC_URL, NAV_LINKS, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("host") ?? "";
  // The Diagnostic lists only its public landing; /m stays out of search.
  if (host.startsWith("diagnostic.")) {
    return [{ url: DIAGNOSTIC_URL, changeFrequency: "monthly", priority: 1 }];
  }
  return NAV_LINKS.map((link) => ({
    url: `${SITE_URL}${link.href === "/" ? "" : link.href}`,
    changeFrequency: "monthly",
    priority: link.href === "/" ? 1 : 0.8,
  }));
}
