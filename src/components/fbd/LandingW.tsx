"use client";

import Image from "next/image";
import { HERO_PLACEHOLDER, heroLoader } from "./heroLoader";
import { useRef, type CSSProperties, type RefObject } from "react";
import { cn } from "@/lib/utils";
import type { LandingPage } from "@/lib/fbd/pack";
import { usePack } from "./PackContext";
import { btnPrimary } from "./styles";
import { delay, useReveal } from "./useReveal";

/**
 * The women's landing page: the same one-page structure as /m, for founders who arrive cold
 * from a text or an email as well as from the guide, in the editorial look and calmer motion.
 */

/** Example result: where each marker rests on the reliance scale (carries · partly · heavily). */
const MARKER_POS = [84, 52, 14];

const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.2em]";
const h2 = "font-sans text-[24px] font-semibold leading-[1.25] tracking-[-0.01em] text-obsidian md:text-[34px]";

export function LandingW({ onStart, headingRef }: { onStart: () => void; headingRef: RefObject<HTMLHeadingElement | null> }) {
  const { COPY, LANDING, AREA_BANDS } = usePack();
  const L = LANDING as LandingPage;
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  const start = (
    <button type="button" className={cn(btnPrimary, "w-full whitespace-nowrap sm:w-auto")} onClick={onStart}>
      {COPY.landing.button}
    </button>
  );

  return (
    <div className="fbd-wl" ref={root}>
      {/* Hero: the headline and invitation, with the photo beside it on desktop and below it on phones. */}
      <section className={cn(wrap, "grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24")}>
        <div className="fbd-enter lg:col-span-6">
          <p className={cn(eyebrow, "mb-6 fbd-label")}>{COPY.landing.eyebrow}</p>
          <h1 ref={headingRef} tabIndex={-1} className="font-heading text-[clamp(34px,4.6vw,60px)] leading-[1.1] text-obsidian outline-none">
            {COPY.landing.headline}
          </h1>
          <p className="mt-7 max-w-[52ch] text-[16px] leading-[1.75] text-slate md:mt-8 md:text-[17px]">{COPY.landing.intro}</p>
          <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-7 md:mt-10">
            {start}
            <p className="text-center text-[13px] text-slate sm:text-left">{COPY.landing.meta}</p>
          </div>
          {L.from && <p className="mt-10 max-w-[560px] border-t border-warm-stone pt-6 text-[14px] leading-[1.6] text-slate">{L.from}</p>}
        </div>
        <div data-reveal="zoom" className="fbd-zoom relative h-[300px] overflow-hidden sm:h-[420px] lg:col-span-6 lg:h-[600px]">
          <Image
            src="/images/editorial-webp/diagnostic-hero-editorial.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[55%_15%]"
            preload
            fetchPriority="high"
            loader={heroLoader}
            placeholder="blur"
            blurDataURL={HERO_PLACEHOLDER}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(22,29,41,0.35),rgba(22,29,41,0)_45%)]" />
        </div>
      </section>

      {/* What she'll see: four quiet lines on the deep navy band, each with a rule that draws in. */}
      <section className="bg-[#161d29] text-ivory">
        <div className={cn(wrap, "py-14 md:py-20")}>
          <p data-reveal className={cn(eyebrow, "text-warm-stone")}>{L.findTitle}</p>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-10">
            {L.bullets.map((b, i) => (
              <li key={i} data-reveal style={delay(150 + i * 160)}>
                <span className="fbd-rule block h-px bg-bronze" style={delay(450 + i * 160)} />
                <span className="font-heading mt-5 block text-[22px] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-2 block max-w-[30ch] text-[16px] leading-[1.6] text-ivory md:text-[17px]">{b}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={cn(wrap, "grid gap-14 py-14 md:py-24 lg:grid-cols-12 lg:gap-16")}>
        {/* An example result, so she can see what she'll receive before she begins. */}
        <div className="lg:col-span-7">
          <h2 data-reveal className={h2}>{L.exampleHeading}</h2>
          <div data-reveal style={delay(120)} className="mt-7 border border-warm-stone bg-white p-6 md:p-10">
            <p className={cn(eyebrow, "text-rosewood")}>{L.example.label}</p>
            <h3 className="font-heading mt-3 text-[24px] leading-[1.2] text-obsidian md:text-[28px]">{L.example.title}</h3>
            <p className="mt-3 max-w-[56ch] text-[14px] leading-[1.65] text-slate">{L.example.subtitle}</p>
            <div className="fbd-zones mt-8 text-[11px] leading-[1.35] text-slate md:text-[12px]" aria-hidden="true">
              <span>{AREA_BANDS.carries}</span>
              <span className="px-2 text-center">{AREA_BANDS.partly}</span>
              <span className="text-right">{AREA_BANDS.heavily}</span>
            </div>
            {L.example.rows.map((r, i) => (
              <div key={r.area} className="mt-6">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-[15px] font-semibold text-obsidian">{r.area}</span>
                  <span className="text-[12.5px] font-medium text-rosewood">{r.level}</span>
                </div>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.08em] text-slate sm:text-[12px] sm:tracking-[0.12em]">{r.line}</p>
                <div className="fbd-zones fbd-track mt-3" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <i
                    className={cn("fbd-marker fbd-glide", i === 0 && "fbd-on")}
                    style={{ left: `${MARKER_POS[i]}%`, "--pos": `${MARKER_POS[i]}%`, "--d": `${500 + i * 250}ms` } as CSSProperties}
                  />
                </div>
              </div>
            ))}
            <p className="mt-9 select-none text-[14px] leading-[1.7] text-slate opacity-70 blur-[4px]" aria-hidden>
              {L.example.insight}
            </p>
          </div>
          <p className="mt-4 text-[13px] text-slate">{L.example.caption}</p>
        </div>

        {/* How it works, including the results call. */}
        <div className="lg:col-span-5 lg:pt-2">
          <h2 data-reveal className={h2}>{L.howHeading}</h2>
          <ol className="mt-8 grid gap-7">
            {L.steps.map((st, i) => (
              <li key={i} data-reveal style={delay(120 + i * 170)} className="flex gap-5">
                <span className="font-heading flex h-10 w-10 flex-none items-center justify-center rounded-full border border-rosewood text-[16px] text-rosewood">
                  {i + 1}
                </span>
                <span className="pt-1">
                  <span className="block text-[16px] font-semibold text-obsidian md:text-[17px]">{st.title}</span>
                  <span className="mt-1 block text-[15px] leading-[1.65] text-slate">{st.body}</span>
                </span>
              </li>
            ))}
          </ol>
          {L.quote && (
            <figure data-reveal className="mt-12 border-l border-rosewood pl-6">
              <blockquote className="font-heading text-[20px] leading-[1.45] text-obsidian md:text-[22px]">&ldquo;{L.quote.text}&rdquo;</blockquote>
              <figcaption className="mt-3 text-[13px] text-slate">{L.quote.who}</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* A closing invitation, so nobody has to scroll back up. */}
      <section className="bg-[#161d29] text-ivory">
        <div data-reveal className={cn(wrap, "flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-20")}>
          <div className="max-w-[640px]">
            <h2 className="font-sans text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] text-ivory md:text-[32px]">{L.closeHeading}</h2>
            <p className="mt-3 text-[13px] text-warm-stone">{L.closeMeta}</p>
          </div>
          <div className="md:flex-none">{start}</div>
        </div>
      </section>
    </div>
  );
}
