"use client";

import { useEffect, useRef } from "react";

interface DimensionPanelProps {
  /** The section this panel belongs to; links to it (or to anything inside the panel) open it. */
  sectionId: string;
  name: string;
  /** Text colour of the toggle, to suit the section's ground. */
  className?: string;
  children: React.ReactNode;
}

/**
 * The fuller detail of a dimension, closed until the visitor asks for it. A native <details>,
 * so it works without JavaScript and its copy stays in the page for search engines.
 */
export function DimensionPanel({ sectionId, name, className = "", children }: DimensionPanelProps) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;

    const openFor = (hash: string) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const target = id ? document.getElementById(id) : null;
      if (!target || (id !== sectionId && !panel.contains(target))) return;
      panel.open = true;
      requestAnimationFrame(() => target.scrollIntoView());
    };
    const onHash = () => openFor(window.location.hash);
    // A second click on the same card doesn't change the hash, so listen for the click too.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (link) openFor(link.getAttribute("href") ?? "");
    };

    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [sectionId]);

  return (
    <details ref={ref} className="group mt-12 lg:mt-16">
      <summary
        className={`mx-auto flex w-fit cursor-pointer list-none items-center gap-3 whitespace-nowrap rounded border border-current px-5 py-4 text-[14px] md:px-7 md:text-[15px] font-semibold transition-opacity duration-200 hover:opacity-75 [&::-webkit-details-marker]:hidden ${className}`}
      >
        <span className="group-open:hidden">Explore {name}</span>
        <span className="hidden group-open:inline">Close {name}</span>
        <span aria-hidden="true" className="transition-transform duration-300 group-open:rotate-180">↓</span>
      </summary>
      {children}
    </details>
  );
}
