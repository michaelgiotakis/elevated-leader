import type { Audience } from "@/lib/fbd/pack";
import { packFor } from "@/lib/fbd/packs";
import { cn } from "@/lib/utils";

/** Header, footer and theme for one version of the diagnostic. */
export function Shell({ audience = "w", children }: { audience?: Audience; children: React.ReactNode }) {
  const { COPY } = packFor(audience);
  return (
    <div className={cn("flex min-h-screen flex-col", audience === "m" && "fbd-m")} data-tone="amber">
      <header className="fbd-chrome border-b border-warm-stone bg-ivory">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-6 px-6 md:h-20 md:px-10">
          <span className="font-heading text-lg tracking-tight text-obsidian md:text-xl">The Elevated Leader</span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-rosewood sm:inline">{COPY.header}</span>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="fbd-chrome border-t border-warm-stone px-6 py-8 text-center text-[13px] text-slate">
        {COPY.footer} · © The Elevated Leader
      </footer>
    </div>
  );
}
