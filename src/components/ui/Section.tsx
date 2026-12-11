import { tw as cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  /** Rendered behind the content, e.g. a <Dusk /> veil. */
  backdrop?: React.ReactNode;
}

/** A full-width band with the standard editorial rhythm and a 1280px container. */
export function Section({ children, className, containerClassName, id, backdrop }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 md:py-28 lg:py-[140px]", backdrop ? "relative" : undefined, className)}>
      {backdrop}
      <Container className={cn(backdrop ? "relative" : undefined, containerClassName)}>{children}</Container>
    </section>
  );
}
