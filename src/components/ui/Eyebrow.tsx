import { tw as cn } from "@/lib/utils";

export type Tone = "rosewood" | "bronze" | "rose" | "gold" | "muted" | "stone";

export const toneText: Record<Tone, string> = {
  rosewood: "text-rosewood",
  bronze: "text-bronze",
  rose: "text-muted-rose",
  gold: "text-gold",
  muted: "text-obsidian/60",
  stone: "text-warm-stone",
};

interface EyebrowProps {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}

/** Section eyebrow: small uppercase label above a heading. */
export function Eyebrow({ children, tone = "rosewood", className }: EyebrowProps) {
  return (
    <p
      data-m="rise"
      className={cn(
        "mb-5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] md:mb-[22px] md:text-[13px]",
        toneText[tone],
        className
      )}
    >
      {children}
    </p>
  );
}

/** Card-level label: tighter uppercase kicker used inside cards and tables. */
export function Kicker({ children, tone = "rosewood", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "mb-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.16em]",
        toneText[tone],
        className
      )}
    >
      {children}
    </p>
  );
}
