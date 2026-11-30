"use client";

import { useState } from "react";
import type { Results as ResultsData } from "@/lib/fbd/engine";
import { AREA_BANDS, COPY } from "@/lib/fbd/content";
import { cn } from "@/lib/utils";

const btn =
  "inline-flex min-h-12 items-center justify-center px-8 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer";

const h2 = "mt-16 mb-5 font-sans text-[clamp(22px,2.4vw,28px)] font-semibold leading-[1.3] text-obsidian";
const p = "mb-4 max-w-[66ch] leading-[1.8]";

function Bullets({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mb-5 ml-5 list-disc space-y-1.5 leading-[1.7] marker:text-rosewood">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

function Track({ pct, on, small, label }: { pct: number; on: boolean; small?: boolean; label: string }) {
  return (
    <div className={cn("fbd-zones fbd-track", small && "fbd-sm")} role="img" aria-label={label}>
      <span />
      <span />
      <span />
      <i className={cn("fbd-marker", on && "fbd-on")} style={{ left: `${pct.toFixed(1)}%` }} />
    </div>
  );
}

export function Results({
  results: r,
  placesFull,
  onRequestCall,
  onRetake,
  headingRef,
}: {
  results: ResultsData;
  placesFull: boolean;
  onRequestCall: () => void;
  onRetake: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const [confirmRetake, setConfirmRetake] = useState(false);
  return (
    <article className="fbd-enter mx-auto max-w-[800px] px-6 py-14 md:py-20">
      <h1 ref={headingRef} tabIndex={-1} className="font-heading text-[clamp(32px,4vw,48px)] leading-[1.15] text-obsidian outline-none">
        {r.firstName}, here are your Freedom By Design results.
      </h1>
      <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.75] text-slate">
        They come from your answers about the last 90 days. They show where to look first; what to change is yours to decide.
      </p>

      {/* Part 1 */}
      <h2 className={h2}>{r.part1.heading}</h2>
      <p className={p}>{r.part1.body}</p>

      {/* Part 2 */}
      <h2 className={h2}>{r.part2.heading}</h2>
      <p className={p}>{r.part2.main}</p>
      <Bullets items={r.part2.bullets} />
      <p className={p}>{r.part2.c3Line}</p>

      <div className="mt-10">
        <div className="fbd-zones mb-5 text-[12px] leading-[1.35] text-slate" aria-hidden="true">
          <span>{AREA_BANDS.carries}</span>
          <span className="px-2 text-center">{AREA_BANDS.partly}</span>
          <span className="text-right">{AREA_BANDS.heavily}</span>
        </div>
        {r.part2.areas.map((a) => (
          <div key={a.index} className="mb-7">
            <div className="mb-3 flex items-baseline justify-between gap-3 font-semibold">
              <span>{a.name}</span>
              {a.tag && <span className="whitespace-nowrap text-[13px] font-medium text-rosewood">{a.tag}</span>}
            </div>
            <Track pct={a.markerPct} on={a.isStart} label={`${a.name}: ${a.band}${a.isStart ? ", " + a.tag : ""}`} />
            <details className="mt-2" open={a.isStart}>
              <summary className="cursor-pointer py-2 text-[14px] text-rosewood">See the three dimensions</summary>
              {a.dimensions.map((d) => (
                <div key={d.name} className="my-3 border-l-2 border-warm-stone pl-4">
                  <div className="mb-2 flex items-baseline justify-between gap-3">
                    <span>
                      <b className="font-semibold">{d.name}</b>
                      <small className="block text-[13px] text-slate">{d.line}</small>
                    </span>
                    {d.tag && <span className="whitespace-nowrap text-[13px] text-rosewood">{d.tag}</span>}
                  </div>
                  <Track small pct={d.markerPct} on={d.lookHere} label={`${d.name}${d.lookHere ? ", look here first" : ""}`} />
                </div>
              ))}
            </details>
          </div>
        ))}
      </div>

      {/* Part 3 */}
      <h2 className={h2}>{r.part3.heading}</h2>
      <p className={p}>{r.part3.body}</p>
      {r.part3.lead && <p className={p}>{r.part3.lead}</p>}
      <Bullets items={r.part3.bullets} />
      {r.part3.fallback && <p className={p}>{r.part3.fallback}</p>}

      {/* Part 4 */}
      <h2 className={h2}>The strengths your business runs on</h2>
      {r.part4.opening && <p className={p}>{r.part4.opening}</p>}
      {r.part4.lines.map((line) => {
        const [strength, ...rest] = line.split(". ");
        return (
          <p key={line} className="my-4 max-w-[66ch] border-l-2 border-warm-stone py-1 pl-5 leading-[1.8]">
            <b className="font-semibold">{strength}.</b> {rest.join(". ")}
          </p>
        );
      })}
      {r.part4.lead && <p className={p}>{r.part4.lead}</p>}
      <Bullets items={r.part4.bullets} />
      {r.part4.fallback && <p className={p}>{r.part4.fallback}</p>}

      {/* Part 5 */}
      <section className="fbd-print-dark mt-16 bg-[#161D29] px-7 py-10 text-ivory md:px-10 md:py-12">
        <h2 className="mb-5 font-sans text-[clamp(22px,2.4vw,28px)] font-semibold">Your results call</h2>
        <p className="mb-4 max-w-[64ch] leading-[1.8]">
          Your results are yours to explore on your own. If you&apos;d like to talk them through, you can request a call. A TEL
          founder will phone you within one business day to clarify your results and talk through whether a 60-minute results
          analysis on Zoom is right for you.
        </p>
        <p className="mb-3 leading-[1.8]">The results analysis covers three things:</p>
        <ol className="mb-6 ml-5 list-decimal space-y-3 leading-[1.75]">
          <li>
            <b className="font-semibold">Where you want to take the business, and the life you want it to support.</b> You told us:{" "}
            {r.part5.future}.
          </li>
          <li>
            <b className="font-semibold">What has stood in the way so far, using your results as the guide.</b> Your answers point to{" "}
            {r.part5.stoodInWay}.
          </li>
          <li>
            <b className="font-semibold">{r.part5.third}</b>
          </li>
        </ol>
        <p className="mb-8 max-w-[64ch] leading-[1.8]">
          You leave with a clear understanding of what needs to change, whether or not you work with TEL. At the end, you and the
          founder decide whether working together is right for both of you.
        </p>
        <button type="button" onClick={onRequestCall} className={cn(btn, "fbd-no-print bg-ivory text-obsidian hover:bg-warm-stone")}>
          {COPY.call.button}
        </button>
        <p className="mt-6 max-w-[64ch] text-[14px] leading-[1.7] text-warm-stone">{placesFull ? COPY.placesFull : COPY.placesOpen}</p>
      </section>

      {/* Closing */}
      <p className="mt-12 max-w-[66ch] text-[14px] leading-[1.75] text-slate">{COPY.about}</p>
      <details className="mt-6 border-t border-warm-stone pt-4">
        <summary className="cursor-pointer py-2 font-semibold">See every answer behind your results</summary>
        {r.evidence.map((group) => (
          <div key={group.area}>
            <h3 className="mb-3 mt-8 font-sans text-[18px] font-semibold">{group.area}</h3>
            {group.items.map((item) => (
              <div key={item.statement} className="my-3 border-l-2 border-warm-stone py-1 pl-4 text-[15px] leading-[1.65]">
                {item.statement}
                <br />
                <b className="font-semibold">{item.answer}</b>
                {item.reversed && <span className="text-slate"> (a lower answer here is the stronger one)</span>}
              </div>
            ))}
          </div>
        ))}
      </details>
      <div className="fbd-no-print mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="button"
          onClick={() => window.print()}
          className={cn(btn, "border border-[rgba(6,7,8,0.6)] text-obsidian hover:bg-obsidian hover:text-ivory")}
        >
          Download or print your results
        </button>
        {!confirmRetake && (
          <button
            type="button"
            onClick={() => setConfirmRetake(true)}
            className="cursor-pointer py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-rosewood underline-offset-4 hover:underline"
          >
            Retake the diagnostic
          </button>
        )}
      </div>
      {confirmRetake && (
        <div className="fbd-no-print mt-6 border-l-2 border-rosewood py-1 pl-5" role="group" aria-label="Retake the diagnostic">
          <p className="mb-4 max-w-[60ch] text-[15px] leading-[1.7] text-slate">
            Starting again clears these results from this browser. If you&apos;d like to keep them, download or print them first.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onRetake}
              className={cn(btn, "bg-[#A07848] text-ivory hover:bg-[#8B6035]")}
            >
              Start again
            </button>
            <button
              type="button"
              onClick={() => setConfirmRetake(false)}
              className={cn(btn, "border border-[rgba(6,7,8,0.6)] text-obsidian hover:bg-obsidian hover:text-ivory")}
            >
              Keep my results
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
