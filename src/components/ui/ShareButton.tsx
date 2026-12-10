"use client";

import { useState } from "react";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

/**
 * Opens the device share sheet where available; otherwise copies the site link.
 */
export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const data = { title: SITE_NAME, text: SITE_TAGLINE, url: SITE_URL };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex items-center justify-center rounded border border-muted-rose px-[30px] py-[17px] text-[15px] text-ivory transition-colors duration-200 hover:bg-muted-rose/10"
    >
      <span aria-live="polite">{copied ? "Link copied" : "Share The Elevated Leader →"}</span>
    </button>
  );
}
