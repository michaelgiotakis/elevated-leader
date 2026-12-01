"use client";

import { useEffect, type CSSProperties, type RefObject } from "react";

/** Scroll reveal for the landing pages: marks each [data-reveal] block with .fbd-in once it comes on screen; CSS does the motion. */
export function useReveal(root: RefObject<HTMLElement | null>) {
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
  }, [root]);
}

/** Stagger for a revealed block: sets --d, which the CSS transitions read. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
