import Image from "next/image";
import Link from "next/link";
import { FOOTER_LINKS, SITE_NAME } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-warm-stone/10 bg-obsidian pb-12 pt-16 text-warm-stone lg:pt-[72px]">
      <Container>
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <Image
              src="/images/brand/logo-stone.webp"
              alt={SITE_NAME}
              width={600}
              height={201}
              unoptimized
              className="mb-[18px] h-[52px] w-auto"
            />
            <p className="font-heading italic text-bronze">Freedom by Design.</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[14px]">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-warm-stone transition-colors duration-150 hover:text-ivory"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-14 text-[12px] text-warm-stone/55">
          &copy; {new Date().getFullYear()} {SITE_NAME} · Preparing to launch in late 2027
        </p>
      </Container>
    </footer>
  );
}
