"use client";

import { useEffect, useRef, useState } from "react";
import { LeverSymbol, type Lever } from "@/components/ui/LeverSymbol";

interface DimensionProps {
  /** Also the id of the section it sits in; links to it (or to anything in the detail) open it. */
  lever: Lever;
  name: string;
  matrix: string;
  /** Text colour of the toggle, to suit the section's ground. */
  toggleClassName: string;
  /** The opening copy, always visible beside the symbol. */
  intro: React.ReactNode;
  /** The fuller detail. Stays in the page while closed, so search engines still read it. */
  children: React.ReactNode;
}

const onLight = { frame: "border-obsidian/10 bg-ivory/45", matrix: "text-obsidian/75" };
const onDark = { frame: "border-warm-stone/15 bg-ivory/[0.04]", matrix: "text-warm-stone" };

/** One of the three dimensions: framed symbol, opening copy, and detail shown on request. */
export function Dimension({ lever, name, matrix, toggleClassName, intro, children }: DimensionProps) {
  const [open, setOpen] = useState(false);
  const detail = useRef<HTMLDivElement>(null);
  const tone = lever === "structure" ? onLight : onDark;

  useEffect(() => {
    const openFor = (hash: string) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const target = id ? document.getElementById(id) : null;
      if (!target || (id !== lever && !detail.current?.contains(target))) return;
      setOpen(true);
      requestAnimationFrame(() => requestAnimationFrame(() => target.scrollIntoView()));
    };
    const onHash = () => openFor(window.location.hash);
    // A second click on the same card doesn't change the hash, so listen for the click too.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (link) openFor(link.getAttribute("href") ?? "");
    };

    const first = requestAnimationFrame(onHash);
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [lever]);

  return (
    <>
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 lg:gap-16">
        <div className={`flex w-full flex-col items-center justify-center rounded-md border px-6 py-10 md:aspect-square md:py-6 ${tone.frame}`}>
          <div data-m="focus" className="relative h-[130px] w-full md:h-[42%]">
            <LeverSymbol lever={lever} bare metallic />
          </div>
          <p className={`mt-7 font-heading text-[19px] italic lg:mt-9 lg:text-[21px] ${tone.matrix}`}>{matrix}</p>
          <span aria-hidden="true" className="mt-4 block h-px w-14 bg-[linear-gradient(90deg,#AA703A,#F2B784_50%,#AA703A)]" />
        </div>
        <div>
          {intro}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${lever}-detail`}
            onClick={() => setOpen(!open)}
            className={`mt-8 inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded border border-current px-5 py-3.5 text-[14px] font-semibold transition-opacity duration-200 hover:opacity-75 md:px-6 ${toggleClassName}`}
          >
            {open ? "Close" : "Explore"} {name}
            <span aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>↓</span>
          </button>
        </div>
      </div>
      <div ref={detail} id={`${lever}-detail`} hidden={!open}>
        {children}
      </div>
    </>
  );
}
