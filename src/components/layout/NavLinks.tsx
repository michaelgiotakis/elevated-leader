"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/site";
import { tw as cn } from "@/lib/utils";

/** Desktop navigation links with the current page underlined in bronze. */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {NAV_LINKS.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "border-b pb-1 text-[13px] uppercase tracking-[0.08em] transition-colors duration-200",
              active
                ? "border-bronze text-ivory"
                : "border-transparent text-warm-stone hover:text-ivory"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
