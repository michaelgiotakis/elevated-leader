import Link from "next/link";
import { tw as cn } from "@/lib/utils";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  tone?: "rosewood" | "bronze";
  className?: string;
}

const tones = {
  rosewood: "text-rosewood border-muted-rose hover:text-obsidian",
  bronze: "text-bronze border-bronze hover:text-warm-stone",
};

/** Underlined editorial link, e.g. "Explore the ecosystem →". */
export function TextLink({ href, children, tone = "rosewood", className }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-block border-b pb-1 text-[15px] font-semibold transition-colors duration-200",
        tones[tone],
        className
      )}
    >
      {children}
    </Link>
  );
}
