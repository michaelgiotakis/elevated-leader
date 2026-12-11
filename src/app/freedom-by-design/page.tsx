import type { Metadata } from "next";
import { Diagnostic } from "@/components/fbd/Diagnostic";
import { Shell } from "@/components/fbd/Shell";

const DESCRIPTION =
  "A complimentary 10-minute diagnostic for female founders of established businesses. See where your business still depends on you most, and where it doesn't need to.";

// The women's landing is public and indexable. The layout keeps everything else in the
// Diagnostic (/m, results links, unsubscribe) hidden from search.
export const metadata: Metadata = {
  metadataBase: new URL("https://diagnostic.theelevatedleader.com.au"),
  description: DESCRIPTION,
  // One official address, so /freedom-by-design on the main domain isn't treated as a copy.
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Freedom By Design Diagnostic",
    description: DESCRIPTION,
    url: "/",
    siteName: "The Elevated Leader",
    type: "website",
    locale: "en_AU",
    images: [{ url: "/images/og/diagnostic-women.jpg", width: 1200, height: 630, alt: "A founder at her desk in the evening, looking out over the city" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freedom By Design Diagnostic",
    description: DESCRIPTION,
    images: ["/images/og/diagnostic-women.jpg"],
  },
};

export default function FreedomByDesignPage() {
  return (
    <Shell>
      <Diagnostic audience="w" placesFull={process.env.FBD_PLACES_FULL === "true"} />
    </Shell>
  );
}
