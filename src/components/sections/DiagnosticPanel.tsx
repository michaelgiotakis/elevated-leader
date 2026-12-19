import { Button } from "@/components/ui/Button";
import { CTA_LINKS } from "@/lib/site";
import { tw as cn } from "@/lib/utils";

interface DiagnosticPanelProps {
  title: string;
  note?: string;
  className?: string;
}

/** An inline sand panel with a line of copy and the Diagnostic button. */
export function DiagnosticPanel({ title, note, className }: DiagnosticPanelProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-md bg-sand px-7 py-9 md:flex-row md:items-center md:justify-between md:gap-10 md:px-12 md:py-10",
        className
      )}
    >
      <div className="min-w-0">
        <p className="mb-1.5 font-heading text-[22px] leading-[1.4] md:text-[26px]">{title}</p>
        {note && <p className="text-[14px] text-obsidian/60">{note}</p>}
      </div>
      <div className="flex shrink-0 flex-col md:max-w-[300px]">
        <Button href={CTA_LINKS.diagnostic}>See where my business leans on&nbsp;me&nbsp;→</Button>
        <p className="mt-4 text-[13px] leading-[1.6] text-obsidian/65 md:text-center">
          Freedom By Design Diagnostic · 10 minutes · Complimentary · Results on screen
        </p>
      </div>
    </div>
  );
}
