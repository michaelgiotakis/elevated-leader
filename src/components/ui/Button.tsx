import Link from "next/link";
import { tw as cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "rose";

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  // Bronze is reserved for the Diagnostic and other priority actions.
  primary: "bg-bronze text-obsidian font-semibold hover:bg-[#A07848]",
  // Refined outline for secondary actions on dark grounds.
  ghost:
    "border border-warm-stone/50 text-ivory hover:border-ivory/70 hover:bg-ivory/[0.06]",
  rose: "border border-muted-rose text-ivory hover:bg-muted-rose/10",
};

const base =
  "inline-flex items-center justify-center text-center rounded px-7 py-4 md:px-[30px] md:py-[18px] font-sans text-[15px] leading-snug text-balance transition-colors duration-200";

/** Links starting with http open in a new tab; internal links use next/link. */
export function Button({ href, variant = "primary", children, className }: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
