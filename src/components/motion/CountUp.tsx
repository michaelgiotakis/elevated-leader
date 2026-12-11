"use client";

import { useEffect, useRef } from "react";

const NUM = /\d+(?:\.\d+)?/g;

/**
 * Counts the numbers in a figure ("42.2%", "$2.5M", "20–30 hrs") up to their value when it
 * comes into view, or down from `from` when that has the same shape ("70–90 hrs").
 * The real figure is what the server renders, so search engines and no-JS visitors see it.
 */
export function CountUp({ value, from, className }: { value: string; from?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const targets = value.match(NUM);
    if (!el || !targets || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (targets.every((t) => !t.includes(".") && Number(t) < 10)) return;

    const starts = from?.match(NUM);
    const begin = targets.map((t, i) => (starts && starts.length === targets.length ? Number(starts[i]) : 0));
    const render = (vals: number[]) => {
      let i = 0;
      return value.replace(NUM, (m) => vals[i++].toFixed((m.split(".")[1] ?? "").length));
    };

    let raf = 0;
    const start = () => {
      if (el.getBoundingClientRect().top > innerHeight * 0.85) return;
      removeEventListener("scroll", start);
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1800);
        const eased = 1 - (1 - k) ** 3;
        el.textContent = render(targets.map((v, i) => begin[i] + (Number(v) - begin[i]) * eased));
          if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    // Checked on scroll rather than with an observer, so a fast flick can't leave a figure at zero.
    raf = requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top > innerHeight * 0.85) el.textContent = render(begin);
      addEventListener("scroll", start, { passive: true });
      start();
    });
    return () => {
      removeEventListener("scroll", start);
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, from]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
    </span>
  );
}
