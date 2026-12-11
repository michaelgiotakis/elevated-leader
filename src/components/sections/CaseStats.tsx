import { tw as cn } from "@/lib/utils";
import { CountUp } from "@/components/motion/CountUp";

export interface CaseStat {
  label: string;
  before: string;
  after: string;
  /** Strike through the "before" value (default true). */
  strike?: boolean;
}

interface CaseStatsProps {
  stats: CaseStat[];
  theme?: "dark" | "light";
  className?: string;
}

/** Before → after figures in a hairline grid. */
export function CaseStats({ stats, theme = "dark", className }: CaseStatsProps) {
  const dark = theme === "dark";
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-px sm:grid-cols-3",
        dark ? "bg-warm-stone/20" : "border border-rule bg-rule",
        className
      )}
    >
      {stats.map((s) => (
        <div key={s.label} className={cn("px-6 py-7 lg:py-8", dark ? "bg-deep-slate" : "bg-ivory")}>
          <dt
            className={cn(
              "mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] lg:text-[12px]",
              dark ? "text-warm-stone" : "text-obsidian/60"
            )}
          >
            {s.label}
          </dt>
          <dd>
            <span
              className={cn(
                "mb-1 block text-[14px] lg:text-[15px]",
                dark ? "text-warm-stone/70" : "text-obsidian/60",
                s.strike !== false && "line-through"
              )}
            >
              {s.before}
            </span>
            <span
              className={cn(
                "block font-heading text-[28px] leading-tight lg:text-[32px]",
                dark ? "text-bronze" : "text-rosewood"
              )}
            >
              <CountUp value={s.after} from={s.before} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
