"use client";

import { useEffect, useState } from "react";

const btnSecondary =
  "inline-flex min-h-12 items-center justify-center px-8 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer border border-[rgba(6,7,8,0.6)] text-obsidian hover:bg-obsidian hover:text-ivory";

/**
 * Booking page: Calendly inline embed, prefilled with her name and email.
 * Set NEXT_PUBLIC_CALENDLY_URL to the founder's event link to switch it on.
 */
export function Booking({
  calendlyUrl,
  firstName,
  email,
  diagnosticId,
  onBack,
  headingRef,
}: {
  calendlyUrl: string | null;
  firstName: string;
  email: string;
  diagnosticId: string | null;
  onBack: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const [booked, setBooked] = useState(false);

  // Calendly tells the host page when a booking is made.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      if (e.data?.event !== "calendly.event_scheduled") return;
      setBooked(true);
      // Stops the follow-up emails. Booking still succeeds if this call fails.
      if (diagnosticId) {
        fetch("/api/fbd/booked", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: diagnosticId }),
          keepalive: true,
        }).catch(() => {});
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [diagnosticId]);

  let src: string | null = null;
  if (calendlyUrl) {
    const url = new URL(calendlyUrl);
    url.searchParams.set("embed_domain", window.location.hostname);
    url.searchParams.set("embed_type", "Inline");
    url.searchParams.set("hide_gdpr_banner", "1");
    if (firstName) url.searchParams.set("name", firstName.trim());
    if (email) url.searchParams.set("email", email.trim());
    // Lets the Calendly webhook match the booking to her stored results.
    if (diagnosticId) url.searchParams.set("utm_content", diagnosticId);
    src = url.toString();
  }

  return (
    <div className="fbd-enter mx-auto max-w-[900px] px-6 py-14 md:py-20">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze">Your results call · 60 minutes on video</p>
      <h1 ref={headingRef} tabIndex={-1} className="font-heading text-[clamp(28px,3.4vw,40px)] leading-[1.18] text-obsidian outline-none">
        {booked ? "Your results call is booked." : "Choose a time"}
      </h1>

      {booked ? (
        <div className="mt-6 max-w-[64ch] leading-[1.8]">
          <p className="mb-4">Your calendar invitation includes the video link.</p>
          <p>Before your call, the founder will phone you briefly to confirm your time and introduce themselves.</p>
        </div>
      ) : src ? (
        <iframe title="Book your results call" src={src} className="mt-8 h-[760px] w-full border-0" />
      ) : (
        <p className="mt-6 max-w-[60ch] leading-[1.8] text-slate">
          Booking opens shortly. Your results stay on the previous page while you have it open.
        </p>
      )}

      <nav className="mt-10">
        <button type="button" className={btnSecondary} onClick={onBack}>
          Back to my results
        </button>
      </nav>
    </div>
  );
}
