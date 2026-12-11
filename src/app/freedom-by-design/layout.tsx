import type { Metadata } from "next";
import { COPY } from "@/lib/fbd/content";
import "./fbd.css";

export const metadata: Metadata = {
  title: { absolute: "Freedom By Design Diagnostic | The Elevated Leader" },
  description: COPY.landing.headline,
  // Hidden from search by default: /m (cold SMS/email traffic only), results links and
  // unsubscribe. The women's landing (page.tsx) opts back in.
  robots: { index: false, follow: false },
};

/** Each page wraps itself in <Shell>, which carries the header, footer and theme for its version. */
export default function DiagnosticLayout({ children }: { children: React.ReactNode }) {
  return children;
}
