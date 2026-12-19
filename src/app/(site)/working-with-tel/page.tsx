import type { Metadata } from "next";
import Image from "next/image";
import { HERO_BLUR } from "@/lib/images";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Kicker } from "@/components/ui/Eyebrow";
import { Heading, PageTitle } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ShareButton } from "@/components/ui/ShareButton";
import { CTA_LINKS, DIAGNOSTIC_HOST } from "@/lib/site";
import { tw } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Working With TEL",
  description:
    "Working 1:1 with one of TEL's founders, beginning with your Diagnostic results. See who TEL is for and what happens next.",
  alternates: { canonical: "/working-with-tel" },
};

const body = "text-[16px] leading-[1.8] text-obsidian/70 md:text-[17px]";

const forYou = [
  ["You're proud of what you've built, and quietly worn down by what it takes to keep it running.", "Everyone sees how well it's going. Fewer see what it takes from you."],
  ["Your business is established, but still heavily depends on your involvement.", "You've built a business and a team around it, yet important decisions, responsibilities or standards still wait for you."],
  ["You're working hard, but the profit doesn't reflect it.", "The business brings in revenue, but the personal pay-off doesn't match the effort it takes."],
  ["The business has outgrown your life.", "It's doing well, but it takes more of your time, energy and presence than you want to give, and the future you want keeps waiting."],
  ["You want a second-in-command or leadership team to run the business day to day.", "You know the business needs people who can carry it, and you want to develop them, not simply add headcount."],
];

const notForYou = [
  ["You're content with how the business runs and how it fits your life.", "That's the outcome TEL works towards. If you're already there, you don't need it."],
  ["You're looking for funding.", "TEL doesn't provide capital. It works on how you lead, how the business is designed and how it runs, with training when your business needs it."],
  ["You want TEL to take over running the business.", "TEL develops you and the business. It doesn't take over operations."],
  ["You'd like a different result but aren't open to trying a different approach.", "TEL works best with owners who'll try things they haven't tried before, take responsibility for results and invest to get a return."],
];

const results = [
  "Where your answers suggest the business still relies on you most: how you lead, how it's designed or how it runs.",
  "Where the effort you put in isn't matched by what you get back.",
  "Where your biggest opportunity most likely sits, and what to focus on to begin with.",
  "Which of your strengths the business leans on most, and where they'd be better used.",
];

const steps = [
  {
    n: "1",
    title: "The Diagnostic",
    text: "Explore your results independently, without any need for a discussion or further commitment.",
    accent: "border-rosewood",
    number: "text-rosewood",
  },
  {
    n: "2",
    title: "An introductory phone call",
    text: "A short call with one of the founders, complimentary at this stage. You'll learn who we are before anything else.",
    accent: "border-eucalyptus",
    number: "text-eucalyptus",
  },
  {
    n: "3",
    title: "Your results call",
    text: "By video, complimentary at this stage. It covers three things: where you want to take the business and the life you want it to support; what has stood in the way so far, using your Diagnostic results as the guide; and whether TEL's methodology is what you need to overcome it.",
    close: "You leave with a clear understanding of what needs to change.",
    accent: "border-eucalyptus",
    number: "text-eucalyptus",
  },
  {
    n: "4",
    title: "Working together, if it's the right fit",
    text: "At the end of your results call you'll have the opportunity to express your interest in working 1:1 with one of TEL's founders. If a place is available and you both agree it's the right fit, you'll settle what the work covers, how often you'll meet and the financial investment, including any training your business needs, before anything is agreed.",
    accent: "border-bronze",
    number: "text-bronze-deep",
  },
];

function FitList({ items, marker, tone }: { items: string[][]; marker: string; tone: "bronze" | "rosewood" }) {
  const rule = tone === "bronze" ? "border-warm-stone" : "border-rule";
  return (
    <ul className={tw("border-t", rule)}>
      {items.map(([title, text], i) => (
        <li key={title} className={tw("py-5", i < items.length - 1 ? `border-b ${rule}` : "pb-0")}>
          <p className="mb-1 flex gap-3.5 text-[15px] font-semibold md:text-[16px]">
            <span aria-hidden="true" className={tw("w-3.5 flex-none", tone === "bronze" ? "text-bronze" : "text-rosewood")}>
              {marker}
            </span>
            <span>{title}</span>
          </p>
          <p className="ml-7 text-[14px] leading-[1.7] text-obsidian/65">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function WorkingPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[560px] items-end overflow-hidden text-ivory md:items-center lg:min-h-[600px]">
        <Image
          src="/images/editorial-webp/editorial-relief-atmosphere.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          blurDataURL={HERO_BLUR}
          unoptimized
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,8,0.35)_0%,rgba(6,7,8,0.85)_70%)] md:bg-[linear-gradient(90deg,rgba(6,7,8,0.85)_0%,rgba(6,7,8,0.55)_45%,rgba(6,7,8,0.1)_80%)]" />
        <Container className="relative py-16 lg:py-[110px]">
          <div className="m-hero max-w-[680px]">
            <Eyebrow tone="gold" className="md:mb-6">Working with TEL</Eyebrow>
            <PageTitle className="mb-6 md:mb-[26px]">
              A business that supports the life you want, not the other way round.
            </PageTitle>
            <p className="text-[17px] leading-[1.8] text-sand md:text-[18px]">
              Working 1:1 with one of TEL&apos;s founders, beginning with your Diagnostic results.
            </p>
          </div>
        </Container>
      </section>

      {/* DIFFERENT */}
      <Section className="lg:pb-[120px]" containerClassName="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>What makes TEL&apos;s approach different?</Eyebrow>
          <Heading className="mb-7">Changing one part without the others is how dependency returns.</Heading>
          <p className={`${body} mb-5`}>
            You may already have worked with a coach, a consultant or someone brought in to set up your systems. Each tends
            to work on one part. If it helped for a while and then slipped back, this is usually why.
          </p>
          <p className="font-heading text-[20px] italic leading-[1.45] text-rosewood md:text-[22px]">
            TEL works on all three dimensions together: how you lead, how the business is designed and how it runs.
          </p>
        </div>
        <div className="rounded-md bg-sand p-8 md:p-12">
          <p className="mb-[18px] text-[16px] leading-[1.8] text-obsidian/75 md:text-[17px]">
            TEL doesn&apos;t replace specialist professionals such as accountants, lawyers or marketers. It develops the
            leadership and organisational foundations that make their work more effective.
          </p>
          <Kicker className="mb-[18px] text-[13px] tracking-[0.14em]">Training added when your business needs it</Kicker>
          <ul className="flex flex-wrap gap-2.5">
            {["Customer acquisition", "AI implementation", "Financial literacy"].map((t) => (
              <li key={t} className="rounded-full border border-rosewood px-[18px] py-[9px] text-[14px] text-rosewood">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* WHO THIS IS FOR */}
      <Section className="bg-sand lg:py-[130px]">
        <Eyebrow>Who this is for</Eyebrow>
        <Heading className="mb-12 lg:mb-16">Is TEL right for your business?</Heading>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-md border-t-[3px] border-bronze bg-ivory p-7 md:p-11">
            <h3 className="mb-2 font-heading text-[24px] font-normal md:text-[26px]">This is for you if:</h3>
            <FitList items={forYou} marker="✓" tone="bronze" />
          </div>
          <div className="rounded-md border border-t-[3px] border-rule border-t-rosewood p-7 md:p-11">
            <h3 className="mb-2 font-heading text-[24px] font-normal text-rosewood md:text-[26px]">This isn&apos;t for you if:</h3>
            <FitList items={notForYou} marker="–" tone="rosewood" />
          </div>
        </div>
        <p className="mt-10 max-w-[860px] text-[15px] leading-[1.8] text-obsidian/70">
          Every business is different. TEL is an integrated approach, not a claim that every business has the same
          challenges. What matters is where yours depends on you most.
        </p>
      </Section>

      {/* DIAGNOSTIC */}
      <Section id="diagnostic" containerClassName="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>Your next step towards Freedom by Design</Eyebrow>
          <Heading className="mb-[22px]">Take the Freedom by Design Diagnostic</Heading>
          <p className="mb-7 font-heading text-[20px] italic leading-[1.5] text-rosewood md:text-[22px]">
            See where your business still leans on you most, and where it doesn&apos;t need to.
          </p>
          <p className="mb-9 text-[16px] leading-[1.8] text-obsidian/70">
            Available now, ahead of launch: your personalised results, and the option of a results call with one of
            TEL&apos;s founders.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <Button href={CTA_LINKS.diagnostic} className="md:px-[34px] md:py-[19px]">
              Get my Freedom By Design results&nbsp;→
            </Button>
            <span className="text-[14px] text-obsidian/60">{DIAGNOSTIC_HOST}</span>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-warm-stone pt-8 sm:grid-cols-2">
            <div>
              <Kicker className="mb-2 tracking-[0.14em]">About the Diagnostic</Kicker>
              <p className="text-[13px] leading-[1.7] text-obsidian/65">
                A new, structured self-assessment built on our integrated methodology, designed to prompt reflection and show
                where to look first. It&apos;s a starting point for reflection, not a benchmark against other founders or a
                scientifically validated psychometric test.
              </p>
            </div>
            <div>
              <Kicker className="mb-2 tracking-[0.14em]">Your answers</Kicker>
              <p className="text-[13px] leading-[1.7] text-obsidian/65">
                Stored securely, not sold or shared with third parties for marketing, and handled under our{" "}
                <Link href="/privacy" className="border-b border-muted-rose text-rosewood hover:text-obsidian">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-md bg-sand p-8 md:p-12">
          <p className="mb-6 text-[15px] font-semibold">In no more than 10 minutes you&apos;ll get personalised results showing:</p>
          <ul className="flex flex-col gap-5 text-[15px] leading-[1.7] text-obsidian/75">
            {results.map((r) => (
              <li key={r} className="flex gap-4">
                <span aria-hidden="true" className="mt-[9px] h-2 w-2 flex-none bg-bronze" />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-rule pt-6 text-[14px] leading-[1.7] text-obsidian/70">
            The Diagnostic is complimentary. No preparation required. Your results appear on screen immediately and are
            emailed to you, so you&apos;ll be asked for your email address.{" "}
            <strong className="font-semibold text-obsidian">No one will call you unless you ask to talk.</strong> Whether you
            take it further with TEL is entirely your choice.
          </p>
        </div>
      </Section>

      {/* WHAT HAPPENS NEXT */}
      <Section id="what-happens-next" className="scroll-mt-20 bg-sand">
        <Eyebrow>After the Diagnostic</Eyebrow>
        <Heading className="mb-[18px]">What happens next</Heading>
        <p className={`${body} mb-12 lg:mb-16`}>After the Diagnostic, what happens next is up to you.</p>
        <ol className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className={tw("border-t-2 pt-8", s.accent)}>
              <p aria-hidden="true" className={tw("mb-[18px] font-heading text-[40px] leading-none md:text-[44px]", s.number)}>
                {s.n}
              </p>
              <h3 className="mb-3.5 font-heading text-[22px] font-normal md:text-[24px]">
                <span className="sr-only">Step {s.n}: </span>
                {s.title}
              </h3>
              <p className="text-[15px] leading-[1.8] text-obsidian/70">{s.text}</p>
              {s.close && <p className="mt-3 text-[15px] font-semibold leading-[1.7] text-eucalyptus">{s.close}</p>}
            </li>
          ))}
        </ol>
      </Section>

      {/* WHY NOW */}
      <Section className="bg-[linear-gradient(180deg,#3E5F52_0%,#2C4339_100%)] text-ivory lg:py-[130px]" containerClassName="grid grid-cols-1 items-center gap-12 md:grid-cols-[300px_1fr] lg:gap-20">
        <div className="rounded-md border border-sand/30 px-8 py-12 text-center">
          <p className="mb-2 font-heading text-[80px] leading-none text-gold md:text-[96px]">3</p>
          <p className="text-[13px] tracking-[0.12em] text-sand">OWNERS PER FOUNDER, UNTIL LAUNCH</p>
        </div>
        <div>
          <Eyebrow tone="gold">Why now?</Eyebrow>
          <Heading size="md" className="mb-7">Up until launch, we&apos;re working with a small founding group.</Heading>
          <p className="text-[16px] leading-[1.8] text-sand md:text-[17px]">
            Each founder works 1:1 with up to three owners at a time, so everyone receives a tailored, hands-on experience.
            Keeping it to three means every owner in the founding group gets our full, hands-on attention. If all places are
            taken, you can still have your results call and join the waiting list.
          </p>
        </div>
      </Section>

      {/* SHARE */}
      <Section className="bg-obsidian text-ivory lg:py-[110px]">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[640px]">
            <p className="mb-3.5 font-heading text-[26px] italic md:text-[32px]">Know a female founder who may benefit from TEL?</p>
            <p className="text-[16px] leading-[1.8] text-warm-stone">
              You don&apos;t need to tell her what to change. Just share The Elevated Leader and let her explore the idea for
              herself.
            </p>
          </div>
          <ShareButton />
        </div>
        <div className="mt-20 border-t border-warm-stone/15 pt-16 text-center lg:mt-24">
          <p className="mb-[18px] text-[16px] text-warm-stone">We know how much of yourself you&apos;ve put into this.</p>
          <p className="mb-3.5 font-heading text-[30px] leading-[1.2] md:text-[40px]">Lead a business that carries more without you.</p>
          <p className="font-heading text-[20px] italic text-bronze md:text-[22px]">Freedom by Design.</p>
        </div>
      </Section>
    </>
  );
}
