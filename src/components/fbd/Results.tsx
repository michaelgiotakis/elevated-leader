"use client";

import { useState } from "react";
import type { Results as ResultsData } from "@/lib/fbd/engine";
import { cn } from "@/lib/utils";
import { usePack } from "./PackContext";
import { btnLight, btnPrimary, btnSecondary } from "./styles";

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

/** One part of the results. In the men's version each part carries its own accent colour. */
function Part({ tone, children }: { tone: "amber" | "blue" | "rust" | "green"; children: React.ReactNode }) {
  return (
    <section className="fbd-part" data-tone={tone}>
      {children}
    </section>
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
  const { COPY, PAGE, AREA_BANDS } = usePack();
  return (
    <article className="fbd-enter mx-auto max-w-[800px] px-6 py-14 md:py-20">
      <h1 ref={headingRef} tabIndex={-1} className="font-heading text-[clamp(32px,4vw,48px)] leading-[1.15] text-obsidian outline-none">
        {PAGE.title(r.firstName)}
      </h1>
      <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.75] text-slate">{PAGE.intro}</p>

      <Part tone="amber">
        <h2 className={h2}>{r.part1.heading}</h2>
        <p className={p}>{r.part1.body}</p>
      </Part>

      <Part tone="blue">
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
                <summary className="cursor-pointer py-2 text-[14px] text-rosewood">{PAGE.seeDimensions}</summary>
                {a.dimensions.map((d) => (
                  <div key={d.name} className="my-3 border-l-2 border-warm-stone pl-4">
                    <div className="mb-2 flex items-baseline justify-between gap-3">
                      <span>
                        <b className="font-semibold">{d.name}</b>
                        <small className="block text-[13px] text-slate">{d.line}</small>
                      </span>
                      {d.tag && <span className="whitespace-nowrap text-[13px] text-rosewood">{d.tag}</span>}
                    </div>
                    <Track small pct={d.markerPct} on={d.lookHere} label={`${d.name}${d.lookHere ? `, ${d.tag ?? "look here first"}` : ""}`} />
                  </div>
                ))}
              </details>
            </div>
          ))}
        </div>
      </Part>

      <Part tone="rust">
        <h2 className={h2}>{r.part3.heading}</h2>
        <p className={p}>{r.part3.body}</p>
        {r.part3.lead && <p className={p}>{r.part3.lead}</p>}
        <Bullets items={r.part3.bullets} />
        {r.part3.fallback && <p className={p}>{r.part3.fallback}</p>}
      </Part>

      <Part tone="green">
        <h2 className={h2}>{PAGE.strengthsHeading}</h2>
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
      </Part>

      {/* Part 5 */}
      <section data-tone="amber" className="fbd-panel fbd-print-dark mt-16 px-7 py-10 md:px-10 md:py-12">
        <h2 className="mb-5 font-sans text-[clamp(22px,2.4vw,28px)] font-semibold">{PAGE.callHeading}</h2>
        <p className="mb-4 max-w-[64ch] leading-[1.8]">{PAGE.callIntro}</p>
        <p className="mb-3 leading-[1.8]">{PAGE.callCovers}</p>
        <ol className="mb-6 ml-5 list-decimal space-y-3 leading-[1.75]">
          <li>
            <b className="font-semibold">{PAGE.callFuture}</b> {PAGE.callFutureLead} {r.part5.future}.
          </li>
          <li>
            <b className="font-semibold">{PAGE.callStood}</b> {PAGE.callStoodLead} {r.part5.stoodInWay}.
          </li>
          <li>
            <b className="font-semibold">{r.part5.third}</b>
          </li>
        </ol>
        <p className="mb-8 max-w-[64ch] leading-[1.8]">{PAGE.callLeave}</p>
        <button type="button" onClick={onRequestCall} className={cn(btnLight, "fbd-no-print")}>
          {COPY.call.button}
        </button>
        <p className="mt-6 max-w-[64ch] text-[14px] leading-[1.7] text-warm-stone">{placesFull ? COPY.placesFull : COPY.placesOpen}</p>
      </section>

      {/* Closing */}
      <p className="mt-12 max-w-[66ch] text-[14px] leading-[1.75] text-slate">{COPY.about}</p>
      <details className="mt-6 border-t border-warm-stone pt-4">
        <summary className="cursor-pointer py-2 font-semibold">{PAGE.evidence}</summary>
        {r.evidence.map((group) => (
          <div key={group.area}>
            <h3 className="mb-3 mt-8 font-sans text-[18px] font-semibold">{group.area}</h3>
            {group.items.map((item) => (
              <div key={item.statement} className="my-3 border-l-2 border-warm-stone py-1 pl-4 text-[15px] leading-[1.65]">
                {item.statement}
                <br />
                <b className="font-semibold">{item.answer}</b>
                {item.reversed && <span className="text-slate"> {PAGE.reversedNote}</span>}
              </div>
            ))}
          </div>
        ))}
      </details>
      <div className="fbd-no-print mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button type="button" onClick={() => window.print()} className={btnSecondary}>
          {PAGE.print}
        </button>
        {!confirmRetake && (
          <button
            type="button"
            onClick={() => setConfirmRetake(true)}
            className="cursor-pointer py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-rosewood underline-offset-4 hover:underline"
          >
            {PAGE.retake}
          </button>
        )}
      </div>
      {confirmRetake && (
        <div className="fbd-no-print mt-6 border-l-2 border-rosewood py-1 pl-5" role="group" aria-label={PAGE.retake}>
          <p className="mb-4 max-w-[60ch] text-[15px] leading-[1.7] text-slate">{PAGE.retakeWarning}</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onRetake} className={btnPrimary}>
              {PAGE.retakeConfirm}
            </button>
            <button type="button" onClick={() => setConfirmRetake(false)} className={btnSecondary}>
              {PAGE.retakeKeep}
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
