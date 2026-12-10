"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, CTA_LINKS } from "@/lib/site";
import { tw as cn } from "@/lib/utils";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="flex items-center lg:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen((v) => !v)}
        className="relative z-[60] flex h-10 w-10 items-center justify-center"
      >
        <span aria-hidden="true" className="relative block h-3.5 w-6">
          <span
            className={cn(
              "absolute left-0 h-px w-6 bg-ivory transition-transform duration-300",
              isOpen ? "top-1.5 rotate-45" : "top-0"
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-1.5 h-px w-6 bg-ivory transition-opacity duration-200",
              isOpen ? "opacity-0" : "opacity-100"
            )}
          />
          <span
            className={cn(
              "absolute left-0 h-px w-6 bg-ivory transition-transform duration-300",
              isOpen ? "top-1.5 -rotate-45" : "top-3"
            )}
          />
        </span>
      </button>

      {/* Full-screen panel below the sticky header. */}
      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 top-[76px] z-[45] flex flex-col bg-obsidian transition-opacity duration-300 ease-out",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto border-t border-warm-stone/20 px-6 pt-6">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={isOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center justify-between border-b border-warm-stone/15 py-5 font-heading text-[28px] transition-colors duration-150",
                  active ? "text-ivory" : "text-warm-stone hover:text-ivory"
                )}
              >
                {link.label}
                <span aria-hidden="true" className="font-sans text-lg text-bronze">
                  →
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 px-6 py-8">
          <a
            href={CTA_LINKS.diagnostic}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            className="block w-full rounded bg-bronze py-5 text-center text-[15px] font-semibold text-obsidian"
          >
            Take the 10-minute Diagnostic →
          </a>
          <p className="mt-4 text-center text-[13px] text-warm-stone/70">
            Complimentary · No preparation required
          </p>
        </div>
      </div>
    </div>
  );
}
