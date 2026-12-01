"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { cn } from "@/lib/utils";
import type { LandingPage } from "@/lib/fbd/pack";
import { usePack } from "./PackContext";
import { btnPrimary } from "./styles";

/**
 * The men's landing page: a one-page pitch for people who arrive cold from a text or an
 * email, not only from the guide. One layout that adapts from phone to desktop.
 */

type Tone = "amber" | "blue" | "rust" | "green";
const BULLET_TONES: Tone[] = ["amber", "blue", "rust", "green"];
/** Example result: where each marker sits on the scale, and its colour. */
const EXAMPLE_ROWS: { pos: number; tone: Tone }[] = [
  { pos: 84, tone: "rust" },
  { pos: 48, tone: "amber" },
  { pos: 12, tone: "green" },
];

const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const eyebrow = "text-xs font-bold uppercase tracking-[0.18em] text-[var(--fbd-hi)]";
const h2 = "font-heading text-[24px] leading-[1.2] text-obsidian md:text-[32px]";

export function LandingM({ onStart, headingRef }: { onStart: () => void; headingRef: RefObject<HTMLHeadingElement | null> }) {
  const { COPY, LANDING } = usePack();
  const L = LANDING as LandingPage;
  const root = useRef<HTMLDivElement>(null);

  // Scroll reveal: mark each [data-reveal] block once it comes on screen; CSS does the motion.
  useEffect(() => {
    const els = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? []);
    if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("fbd-in"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("fbd-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
  const start = (
    <button type="button" className={cn(btnPrimary, "fbd-cta w-full sm:w-auto")} onClick={onStart}>
      {COPY.landing.button}
    </button>
  );

  return (
    <div data-tone="amber" ref={root}>
      {/* A: headline, what he gets, button. B: who it's from. Photo beside on desktop, below on phones. */}
      <section className={cn(wrap, "grid gap-10 py-10 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-20")}>
        <div className="fbd-enter lg:col-span-7">
          <p className={eyebrow}>{COPY.landing.eyebrow}</p>
          <h1 ref={headingRef} tabIndex={-1} className="font-heading mt-4 text-[clamp(34px,4.4vw,56px)] leading-[1.06] text-obsidian outline-none">
            {COPY.landing.headline}
          </h1>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.6] text-[#d0d4da] md:text-[19px]">{COPY.landing.intro}</p>
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6">
            {start}
            <p className="text-center text-[13px] text-slate sm:text-left">{COPY.landing.meta}</p>
          </div>
          {L.from && (
            <div className="mt-8 flex max-w-[600px] items-center gap-4 border-t border-warm-stone pt-6">
              <p className="text-[14px] leading-[1.5] text-slate">{L.from}</p>
            </div>
          )}
        </div>
        <div data-reveal className="fbd-zoom relative h-[240px] overflow-hidden rounded-[4px] sm:h-[340px] lg:col-span-5 lg:h-[560px]">
          <Image
            src="/images/editorial-webp/diagnostic-hero-men.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-[45%_40%] lg:object-[45%_35%]"
            priority
            unoptimized
          />
          <div className="fbd-m-stripe absolute inset-x-0 top-0 h-[6px]" />
        </div>
      </section>

      {/* C: what he'll find out, one colour per point. */}
      <section className="border-t border-warm-stone">
        <div className={cn(wrap, "py-10 md:py-16")}>
          <p data-reveal className={eyebrow}>{L.findTitle}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {L.bullets.map((b, i) => (
              <li
                key={i}
                data-tone={BULLET_TONES[i]}
                data-reveal="pop"
                style={delay(120 + i * 130)}
                className="fbd-point flex gap-4 rounded-[3px] border-l-[3px] border-[var(--fbd-hi)] bg-[var(--m-panel)] px-4 py-4 lg:flex-col lg:gap-2 lg:border-l-0 lg:border-t-[3px] lg:px-5 lg:pt-5 lg:pb-6"
              >
                <span className="w-4 text-[16px] font-extrabold text-[var(--fbd-hi)] lg:text-[18px]">{i + 1}</span>
                <span className="text-[15px] leading-[1.45] text-obsidian lg:text-[16px]">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cn(wrap, "grid gap-12 pb-12 md:pb-20 lg:grid-cols-11 lg:gap-16")}>
        {/* D: an example result, so he can see the payoff before he starts. */}
        <div className="lg:col-span-6">
          <h2 data-reveal className={h2}>{L.exampleHeading}</h2>
          <div data-reveal style={delay(100)} data-tone="blue" className="mt-5 rounded-[6px] border-t-4 border-[var(--fbd-hi)] bg-[var(--m-panel)] p-5 md:p-7">
            <p className={eyebrow}>{L.example.label}</p>
            <h3 className="font-heading mt-2 text-[20px] text-obsidian md:text-[22px]">{L.example.title}</h3>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-slate">{L.example.subtitle}</p>
            {L.example.rows.map((r, i) => (
              <div key={r.area} className="mt-5" data-tone={EXAMPLE_ROWS[i].tone}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[14px] font-semibold text-obsidian">{r.area}</span>
                  <span className="text-right text-[12.5px] font-semibold text-[var(--fbd-hi)]">{r.level}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-slate">{r.line}</p>
                <div className="relative mt-2" aria-hidden>
                  <div className="flex h-[10px] overflow-hidden rounded-full md:h-[12px]">
                    {[0, 1, 2].map((s) => (
                      <span key={s} className="flex-1 border-r-2 border-[var(--m-panel)] bg-[#2a3038] last:border-r-0" />
                    ))}
                  </div>
                  <span
                    className="fbd-dot absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--m-panel)] bg-[var(--fbd-hi)]"
                    style={{ left: `${EXAMPLE_ROWS[i].pos}%`, "--pos": `${EXAMPLE_ROWS[i].pos}%`, "--d": `${400 + i * 200}ms` } as CSSProperties}
                  />
                </div>
              </div>
            ))}
            <p className="mt-7 select-none text-[13.5px] leading-[1.55] text-[#c9cdd3] opacity-70 blur-[4px]" aria-hidden>
              {L.example.insight}
            </p>
          </div>
          <p className="mt-3 text-[13px] text-slate">{L.example.caption}</p>
        </div>

        {/* E: how it works, including the call. F: a real quote, once there is one. */}
        <div className="lg:col-span-5">
          <h2 data-reveal className={h2}>{L.howHeading}</h2>
          <ol className="mt-6 grid gap-5 md:gap-6" data-tone="green">
            {L.steps.map((st, i) => (
              <li key={i} data-reveal style={delay(100 + i * 150)} className="flex gap-4">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-[var(--fbd-hi)] text-[13px] font-extrabold text-[var(--fbd-hi)] md:h-9 md:w-9">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[15px] font-bold text-obsidian md:text-[17px]">{st.title}</span>
                  <span className="mt-0.5 block text-[14px] leading-[1.5] text-slate md:text-[15px]">{st.body}</span>
                </span>
              </li>
            ))}
          </ol>
          {L.quote && (
            <figure data-reveal data-tone="rust" className="mt-10 border-l-[3px] border-[var(--fbd-hi)] pl-5">
              <blockquote className="text-[18px] font-semibold leading-[1.4] text-obsidian md:text-[20px]">&ldquo;{L.quote.text}&rdquo;</blockquote>
              <figcaption className="mt-2 text-[13px] text-slate">{L.quote.who}</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* G: a second button, so nobody has to scroll back up. */}
      <section className="border-t border-warm-stone bg-[var(--m-panel)]">
        <div data-reveal className={cn(wrap, "flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-14")}>
          <div>
            <h2 className="font-heading text-[24px] leading-[1.15] text-obsidian md:text-[34px]">{L.closeHeading}</h2>
            <p className="mt-2 text-[13px] text-slate">{L.closeMeta}</p>
          </div>
          <div className="md:flex-none">{start}</div>
        </div>
      </section>
    </div>
  );
}
