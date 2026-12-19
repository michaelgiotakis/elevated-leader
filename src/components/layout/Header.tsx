import Image from "next/image";
import Link from "next/link";
import { CTA_LINKS, SITE_NAME } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { NavLinks } from "@/components/layout/NavLinks";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-obsidian">
      <Container>
        <div className="flex h-[76px] items-center justify-between gap-6 lg:h-[90px]">
          <Link href="/" className="shrink-0" aria-label={`${SITE_NAME} home`}>
            <Image
              src="/images/brand/logo-stone.webp"
              alt={SITE_NAME}
              width={600}
              height={201}
              preload
              unoptimized
              className="h-[38px] w-auto lg:h-[46px]"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-9">
            <NavLinks />
            <a
              href={CTA_LINKS.diagnostic}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-bronze px-4 xl:px-[22px] py-[13px] text-[14px] font-semibold tracking-[0.04em] text-obsidian transition-colors duration-200 hover:bg-[#A07848]"
            >
              The Diagnostic →
            </a>
          </nav>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
