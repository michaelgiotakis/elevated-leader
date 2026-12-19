import type { NextConfig } from "next";

// Pages from the previous site (archived at tag legacy-site-v1) and where they now land.
// Scoped to the main domain so the Diagnostic subdomain is never affected.
const mainSiteOnly = [{ type: "host" as const, value: "^(?!diagnostic\\.).*" }];

const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/method", destination: "/ecosystem" },
  { source: "/courses", destination: "/ecosystem" },
  { source: "/courses/:path*", destination: "/ecosystem" },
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
  // Let browsers and Vercel's CDN keep images for 30 days (they default to revalidating
  // on every visit). If an image is replaced under the same name, rename the file.
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, has: mainSiteOnly, permanent: true }));
  },
};

export default nextConfig;
