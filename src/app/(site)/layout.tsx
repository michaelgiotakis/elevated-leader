import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Share settings for the main site only; the Diagnostic sets its own.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: SITE_NAME,
    images: [
      {
        url: "/images/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "A founder sitting by a window in warm afternoon light",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/images/og/home.jpg"] },
};

// Main-site chrome. The diagnostic lives outside this group with its own frame.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-ivory focus:px-4 focus:py-2 focus:text-obsidian"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
