import type { Metadata } from "next";
import { Diagnostic } from "@/components/fbd/Diagnostic";
import { Shell } from "@/components/fbd/Shell";
import { PACK_M } from "@/lib/fbd/content-m";

// The link preview a text, WhatsApp, LinkedIn or Slack shows when someone shares /m.
const SHARE = {
  title: "Is your business still running through you?",
  description: "Free 10-minute check for business owners. Results straight away.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://diagnostic.theelevatedleader.com.au"),
  description: PACK_M.COPY.landing.headline,
  openGraph: {
    ...SHARE,
    url: "/m",
    siteName: "The Elevated Leader",
    type: "website",
    locale: "en_AU",
    images: [{ url: "/images/og/diagnostic-men.jpg", width: 1200, height: 630, alt: "A tradie in his ute in the driveway at dusk, still on the phone" }],
  },
  twitter: { card: "summary_large_image", ...SHARE, images: ["/images/og/diagnostic-men.jpg"] },
};

/** The men's version: diagnostic.theelevatedleader.com.au/m */
export default function FreedomByDesignMen() {
  return (
    <Shell audience="m">
      <Diagnostic audience="m" placesFull={process.env.FBD_PLACES_FULL === "true"} />
    </Shell>
  );
}
