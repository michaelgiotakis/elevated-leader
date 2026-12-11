"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Scroll choreography for the main site. Without JavaScript, or with reduced motion
 * switched on, nothing here runs and every element simply shows.
 *
 * - data-m="rise" | "stagger" | "focus" | "build" | "sweep": revealed once on reaching the reading line (styles in globals.css)
 * - data-m-parallax="0.2": moves at a fraction of the scroll speed, relative to its parent
 * - data-m-dusk: an ivory veil over a dark section that fades as the section scrolls in
 */
export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Set up a frame after the page wakes, keeping this out of its busiest moment.
    let cleanup = () => {};
    const boot = requestAnimationFrame(() => (cleanup = setup()));
    return () => {
      cancelAnimationFrame(boot);
      cleanup();
    };
  }, [pathname]);

  return null;
}

function setup() {
  const root = document.documentElement;
  const h = innerHeight;

  document.querySelectorAll<HTMLElement>('[data-m="stagger"]').forEach((parent) => {
    Array.from(parent.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--m-i", String(i)));
  });

  // Whatever is already on screen shows at once; everything below waits for its moment.
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-m]"));
  items.forEach((el) => {
    if (el.getBoundingClientRect().top < h * 0.92) el.classList.add("m-in");
  });
  root.classList.add("m-on");

  // Checked on every scroll frame rather than with an observer, so a fast flick can't skip one.
  let pending = items.filter((el) => !el.classList.contains("m-in"));
  const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-m-parallax]"));
  const dusk = Array.from(document.querySelectorAll<HTMLElement>("[data-m-dusk]"));

  let raf = 0;
  const tick = () => {
    raf = 0;
    const vh = innerHeight;
    if (pending.length) {
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top > vh * 0.88) return true;
        el.classList.add("m-in");
        return false;
      });
    }
    for (const el of parallax) {
      const r = el.parentElement!.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      el.style.transform = `translate3d(0, ${(-r.top * Number(el.dataset.mParallax)).toFixed(1)}px, 0)`;
    }
    for (const el of dusk) {
      const r = el.parentElement!.getBoundingClientRect();
      // Only veiled just before it scrolls into view, so the section is never left covered at rest.
      el.style.opacity = r.top > vh * 1.3 ? "0" : (1 - ease(clamp((vh - r.top) / (vh * 0.55)))).toFixed(3);
    }
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };
  tick();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", onScroll);
  };
}

/** The ivory veil for a dark section; place it as the section's first child. */
export function Dusk() {
  return <div data-m-dusk aria-hidden className="pointer-events-none absolute inset-0 bg-ivory opacity-0" />;
}
