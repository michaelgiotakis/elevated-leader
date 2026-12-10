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
      <Button href={CTA_LINKS.diagnostic} className="shrink-0">
        Take the 10-minute Diagnostic →
      </Button>
    </div>
  );
}
