import type { Metadata } from "next";
import { Diagnostic } from "@/components/fbd/Diagnostic";
import { Shell } from "@/components/fbd/Shell";
import { PACK_M } from "@/lib/fbd/content-m";

export const metadata: Metadata = { description: PACK_M.COPY.landing.headline };

/** The men's version: diagnostic.theelevatedleader.com.au/m */
export default function FreedomByDesignMen() {
  return (
    <Shell audience="m">
      <Diagnostic audience="m" placesFull={process.env.FBD_PLACES_FULL === "true"} />
    </Shell>
  );
}
