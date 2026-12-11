import { tw as cn } from "@/lib/utils";

type HeadingSize = "md" | "lg" | "xl";

const sizes: Record<HeadingSize, string> = {
  md: "text-[30px] leading-[1.2] md:text-[36px] lg:text-[40px]",
  lg: "text-[32px] leading-[1.17] md:text-[40px] lg:text-[44px] lg:leading-[1.15]",
  xl: "text-[34px] leading-[1.15] md:text-[42px] lg:text-[48px] lg:leading-[1.12]",
};

interface HeadingProps {
  children: React.ReactNode;
  size?: HeadingSize;
  as?: "h2" | "h3";
  className?: string;
}

/** Section heading in Playfair Display, regular weight. */
export function Heading({ children, size = "lg", as: Tag = "h2", className }: HeadingProps) {
  return (
    <Tag data-m="rise" className={cn("font-heading font-normal text-balance", sizes[size], className)}>
      {children}
    </Tag>
  );
}

/** Page title (H1) in Playfair Display. */
export function PageTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h1
      className={cn(
        "font-heading font-normal text-[40px] leading-[1.1] text-balance sm:text-[50px] lg:text-[64px] lg:leading-[1.08]",
        className
      )}
    >
      {children}
    </h1>
  );
}
