"use client";

import { useEffect, useRef } from "react";

interface LitTextProps {
  parts: { text: string; className?: string }[];
  className?: string;
}

/** A key statement whose words brighten one by one as it scrolls through the reading line. */
export function LitText({ parts, className }: LitTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = innerHeight;
      const r = el.getBoundingClientRect();
      // Words only dim just before the statement scrolls into view, so it's never left dim at rest.
      const p = r.top > vh * 1.3 ? 1 : Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.5)));
      const lit = p * words.length;
      words.forEach((w, i) => (w.style.opacity = String(0.2 + 0.8 * Math.min(1, Math.max(0, lit - i)))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {parts.map((part, pi) => (
        <span key={pi} className={part.className}>
          {part.text.split(/(\s+)/).map((w, i) =>
            /^\s*$/.test(w) ? w : (
              <span key={i} data-w className="transition-opacity duration-300">
                {w}
              </span>
            )
          )}
        </span>
      ))}
    </p>
  );
}
