import type { Metadata } from "next";
import { COPY } from "@/lib/fbd/content";
import "./fbd.css";

export const metadata: Metadata = {
  title: { absolute: "Freedom By Design Diagnostic | The Elevated Leader" },
  description: COPY.landing.headline,
  // Private while founders test. Remove at public launch (spec section 6).
  robots: { index: false, follow: false },
};

export default function DiagnosticLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="fbd-chrome border-b border-warm-stone bg-ivory">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-6 px-6 md:h-20 md:px-10">
          <span className="font-heading text-lg tracking-tight text-obsidian md:text-xl">The Elevated Leader</span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-rosewood sm:inline">
            Freedom By Design Diagnostic
          </span>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="fbd-chrome border-t border-warm-stone px-6 py-8 text-center text-[13px] text-slate">
        {COPY.footer} · © The Elevated Leader
      </footer>
    </>
  );
}
