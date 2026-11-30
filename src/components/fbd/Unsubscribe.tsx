"use client";

import { useState } from "react";
import { btnPrimary } from "./Diagnostic";

/** Asks before unsubscribing, so a mail scanner opening the link can't unsubscribe her. */
export function Unsubscribe({ id }: { id: string }) {
  const [state, setState] = useState<"ask" | "working" | "done" | "error">("ask");

  const confirm = async () => {
    setState("working");
    try {
      const res = await fetch(`/api/fbd/unsubscribe?id=${encodeURIComponent(id)}`, { method: "POST" });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="fbd-enter mx-auto max-w-[640px] px-6 py-16 md:py-24">
      <h1 className="font-heading text-[clamp(28px,3.4vw,40px)] leading-[1.18] text-obsidian">
        {state === "done" ? "You're unsubscribed." : "Unsubscribe from our emails"}
      </h1>
      {state === "done" ? (
        <p className="mt-6 leading-[1.8] text-slate">
          You won&apos;t receive any more emails from The Elevated Leader. Your results link still works whenever you&apos;d like to
          revisit it.
        </p>
      ) : (
        <>
          <p className="mt-6 leading-[1.8] text-slate">
            This stops the remaining emails about your results and any future leadership and business insights.
          </p>
          <button type="button" className={btnPrimary + " mt-8"} onClick={confirm} disabled={state === "working" || !id}>
            {state === "working" ? "Unsubscribing…" : "Unsubscribe"}
          </button>
          {state === "error" && (
            <p className="mt-6 text-[14px] text-rosewood" role="alert">
              Something went wrong. Please try again, or reply to any of our emails and we&apos;ll remove you.
            </p>
          )}
        </>
      )}
    </div>
  );
}
