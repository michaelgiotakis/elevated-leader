import type { NextConfig } from "next";

// Pages from the previous site (archived at tag legacy-site-v1) and where they now land.
// Scoped to the main domain so the Diagnostic subdomain is never affected.
const mainSiteOnly = [{ type: "host" as const, value: "^(?!diagnostic\\.).*" }];

const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/courses", destination: "/method" },
  { source: "/courses/:path*", destination: "/method" },
  { source: "/flagship", destination: "/working-with-tel" },
  { source: "/checkout", destination: "/working-with-tel" },
  { source: "/faq", destination: "/working-with-tel" },
  { source: "/thank-you", destination: "/" },
  { source: "/diagnostic", destination: "https://diagnostic.theelevatedleader.com.au" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 604800,
  },
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, has: mainSiteOnly, permanent: true }));
  },
};

export default nextConfig;
