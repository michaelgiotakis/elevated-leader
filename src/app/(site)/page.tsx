import type { Metadata } from "next";
import Image from "next/image";
import { HERO_BLUR } from "@/lib/images";
import { LeverSymbol } from "@/components/ui/LeverSymbol";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Kicker } from "@/components/ui/Eyebrow";
import { Heading, PageTitle } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { CaseStats } from "@/components/sections/CaseStats";
import { DiagnosticPanel } from "@/components/sections/DiagnosticPanel";
import { CountUp } from "@/components/motion/CountUp";
import { LitText } from "@/components/motion/LitText";
import { Dusk } from "@/components/motion/ScrollMotion";
import { CTA_LINKS, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} · ${SITE_TAGLINE.replace(/\.$/, "")}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

const body = "text-[16px] leading-[1.8] text-obsidian/70 md:text-[17px]";

const patterns = [
  ["Decisions keep returning to you.", "Your team handles routine matters. Unfamiliar situations and significant decisions still need your approval.", "It's quicker if I just make the call."],
  ["Progress depends on your attention.", "Important work stalls until you step in to chase progress, remove obstacles or connect the right people.", "If I slow down, everything will fall apart."],
  ["The answers live in your head.", "Your team brings you questions because nobody else has the answer yet.", "Nobody else knows how it really works."],
  ["Delegation creates more management.", "You hand work over, then explain, check, correct or rescue it.", "By the time I explain it, I could have done it myself."],
  ["Working on the business keeps losing to working in it.", "Strategy and improvement get squeezed out by day-to-day demands.", "I'll get to the bigger picture once things calm down."],
];

const costs = [
  ["Your best hours", "Every hour spent resolving what others could reliably handle is an hour not spent on strategy, commercial opportunities or developing leaders. Add up those hours across a week. What would you do with them?"],
  ["Peace of mind", "It's hard to switch off when things stay unresolved until you get to them. A week off can generate a backlog instead of rest. A business can generate substantial revenue and profit without being designed to support the life you want to lead."],
  ["Business value", "What only you know stays with you. If you ever want to sell or hand the business over, that can make it harder."],
];

const shares = [
  ["42.2%", "of Australia's sole traders are led by women"],
  ["15.2%", "of incorporated companies are led by women"],
  ["8.1%", "of medium-sized companies are led by women"],
  ["7%", "of large companies are led by women"],
];

const dimensions = [
  {
    reveal: "focus",
    lever: "self" as const,
    label: "01 · How you lead",
    title: "Elevate Your Self",
    matrix: "The Ascension Matrix",
    text: "The subconscious beliefs and patterns behind how you read situations, make decisions and lead under pressure, plus your capacity to think, perform and recover from daily demands. This part is designed solely for women.",
  },
  {
    reveal: "build",
    lever: "structure" as const,
    label: "02 · How the business is designed",
    title: "Streamline Your Structure",
    matrix: "The Stability Matrix",
    text: "Clear vision and direction, a sharper focus on the work that best fits that direction, and the foresight to know where effort will count most.",
  },
  {
    reveal: "sweep",
    lever: "leverage" as const,
    label: "03 · How the business runs",
    title: "Unlock Your Leverage",
    matrix: "The Freedom Matrix",
    text: "A team and ways of working that let the business run, own its results and improve, without everything coming back to you.",
  },
];

// Each lever gets its own band in its own world: midnight for Self, warm stone for
// Structure, obsidian for Leverage. The light falls on the symbol's side.
const leverBand = {
  self: {
    bg: "bg-navy bg-[radial-gradient(ellipse_at_28%_50%,#323847_0%,#161D29_75%)]",
    kicker: "gold" as const,
    title: "text-ivory",
    matrix: "text-warm-stone",
    text: "text-warm-stone",
  },
  structure: {
    bg: "bg-sand bg-[radial-gradient(ellipse_at_72%_50%,#F6F1E9_0%,#E9E0D3_55%,#D4C7B7_100%)]",
    kicker: "rosewood" as const,
    title: "text-obsidian",
    matrix: "text-obsidian/75",
    text: "text-obsidian/70",
  },
  leverage: {
    bg: "bg-obsidian bg-[radial-gradient(ellipse_at_28%_50%,#1B1D21_0%,#060708_75%)]",
    kicker: "gold" as const,
    title: "text-ivory",
    matrix: "text-ivory/80",
    text: "text-ivory/75",
  },
};

const possibilities = [
  "You might spend your best hours on strategy, innovation or the work you find most meaningful.",
  "You might take the long weekend, the slow morning or the month away.",
  "Or you might stay deeply involved because you enjoy it, not because the business can't perform without you.",
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[640px] items-end overflow-hidden bg-obsidian text-ivory lg:min-h-[760px] lg:items-center">
        <div data-m-parallax="0.2" className="absolute inset-0 lg:left-auto lg:w-[68%]">
          <Image
            src="/images/editorial-webp/homepage-editorial-hero.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={HERO_BLUR}
            unoptimized
            sizes="(min-width: 1024px) 68vw, 100vw"
            className="object-cover object-[70%_center] opacity-90 motion-safe:animate-[clarityDrift_28s_ease-in-out_infinite_alternate] lg:object-[60%_center]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,8,0.25)_0%,rgba(6,7,8,0.7)_45%,#060708_85%)] lg:bg-[linear-gradient(90deg,#060708_34%,rgba(6,7,8,0.75)_52%,rgba(6,7,8,0)_80%)]" />
        <Container className="relative py-16 lg:py-[120px]">
          <div className="m-hero max-w-[600px]">
            <Eyebrow tone="bronze" className="md:mb-7">
              For female founders of established businesses
            </Eyebrow>
            <PageTitle className="mb-7">Lead a business that carries more without you</PageTitle>
            <p className="mb-10 font-heading text-[19px] italic leading-[1.5] text-muted-rose md:mb-12 md:text-[22px]">
              You&apos;ve held it all together this far. Now build a business that can hold more, so you get to choose what stays yours.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-[18px]">
              <Button href={CTA_LINKS.diagnostic}>See where my business leans on&nbsp;me&nbsp;→</Button>
              <p className="mb-2 text-[13px] leading-[1.6] text-warm-stone/75 sm:order-last sm:mb-0 sm:basis-full">
                Freedom By Design Diagnostic · 10 minutes · Complimentary · Results on screen
              </p>
              <Button href="/ecosystem" variant="ghost">
                Explore the ecosystem
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* IMAGINE */}
      <Section className="lg:pb-[120px]" containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Eyebrow>Freedom by Design</Eyebrow>
          <Heading className="mb-8">You&apos;ve established a business. But how much of it still waits for you?</Heading>
          <p className={body}>
            You&apos;ve built something most people never do, often while carrying more than anyone sees. You built the
            team. You invested in better ways of working. And still, the decisions that matter, the problems nobody else
            quite solves and the final say on quality still find their way back to you. And with them comes the
            pressure, the sleepless nights and a weight you rarely put down, because it all still falls on you.
          </p>
          <div data-m="stagger" className="my-8 space-y-3 border-l-2 border-muted-rose/60 pl-6 font-heading text-[19px] italic leading-[1.45] text-rosewood md:text-[21px]">
            <p>Answering your team from the edge of the pool at swimming lessons.</p>
            <p>Lying awake rehearsing tomorrow&apos;s hard conversation.</p>
            <p>Being the one everyone leans on, at work and at home, with no one to lean on yourself.</p>
            <p>Saying you&apos;re fine, because from the outside it all looks fine.</p>
          </div>
          <p className={body}>None of that is a flaw in you.</p>
        </div>
        <div className="border-t border-warm-stone pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
          <Eyebrow tone="muted" className="tracking-[0.14em]">
            The business on the other side of that
          </Eyebrow>
          <div data-m="stagger" className="mb-8 space-y-[18px] font-heading text-[22px] leading-[1.4] md:text-[26px]">
            <p>A business where your team owns more of the outcomes.</p>
            <p>Where important work doesn&apos;t wait for you.</p>
            <p>Where a week away doesn&apos;t end in a backlog.</p>
          </div>
          <p className="text-[16px] leading-[1.8] text-obsidian/70">
            Getting there isn&apos;t about stepping away from leadership. It&apos;s about changing how you lead and
            building a team around you that can hold more of it.
          </p>
        </div>
      </Section>

      {/* PATTERNS */}
      <Section className="bg-sand lg:py-[130px]" containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <Eyebrow>Does this sound familiar?</Eyebrow>
          <Heading size="md" className="mb-8">You may recognise these patterns, and the voice that comes with them.</Heading>
          <ol data-m="stagger" className="border-t border-rule">
            {patterns.map(([title, text, voice], i) => (
              <li key={title} className="flex gap-6 border-b border-rule py-[22px]">
                <span className="w-6 flex-none font-heading text-[22px] text-rosewood">{i + 1}</span>
                <div>
                  <p className="mb-1.5 font-heading text-[20px] leading-snug md:text-[22px]">{title}</p>
                  <p className="text-[15px] leading-[1.7] text-obsidian/70">{text}</p>
                  <p className="mt-2.5 font-heading text-[17px] italic leading-snug text-rosewood">“{voice}”</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:pt-[118px]">
          <p className={`${body} mb-1.5`}>
            You&apos;ve made countless decisions, solved problems and taken responsibility for keeping important parts of
            the business moving. When something needed doing, you found a way. When a problem emerged, you worked through
            it. When standards mattered, you held the line.
          </p>
          <p className={`${body} mb-7`}>That&apos;s how the business got here.</p>
          <LitText
            className="mb-8 font-heading text-[22px] leading-[1.4] md:text-[26px]"
            parts={[{ text: "But the strengths that built your business can become the ones it can’t run without." }]}
          />
          <p className="font-heading text-[20px] italic leading-[1.45] text-rosewood md:text-[22px]">
            Some of what comes back to you should. But how much of it needs to?
          </p>
        </div>
      </Section>

      {/* REFRAME */}
      <Section className="lg:py-[130px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>When the business relies on you</Eyebrow>
            <Heading size="md" className="mb-7">
              This isn&apos;t a leadership failure. It&apos;s how the business learned to work.
            </Heading>
            <p className={`${body} mb-5`}>
              These patterns don&apos;t point to poor leadership or an incapable team. Often they emerge because you became
              the business&apos;s most reliable source of direction, judgement and problem-solving. Over time, the business
              learned to return important matters to the person most likely to resolve them.
            </p>
            <p className={body}>
              That&apos;s why getting better at handling everything can backfire. The more capable you become, the more the
              business learns to lean on you.
            </p>
          </div>
          <div data-m="rise" className="rounded-md bg-sand p-8 md:p-[52px]">
            <p className="mb-6 text-[15px] leading-[1.7] text-obsidian/70">
              Most owners we&apos;ve coached start with the same question. The one that changes things is a different one.
            </p>
            <Kicker className="tracking-[0.18em]">From</Kicker>
            <p className="mb-8 text-[17px] text-obsidian/60 md:text-[18px]">How can I manage everything more effectively?</p>
            <Kicker className="tracking-[0.18em]">To</Kicker>
            <p className="font-heading text-[24px] leading-[1.3] text-rosewood md:text-[30px]">
              What does my business need to become capable of, so I don&apos;t have to carry so much of it myself?
            </p>
          </div>
        </div>

        <Eyebrow tone="muted" className="mt-20 tracking-[0.14em] lg:mt-24">
          What it costs, beyond your time
        </Eyebrow>
        <p className={`${body} mb-10 max-w-[860px]`}>
          When the important decisions, responsibilities and knowledge all sit with you, the cost doesn&apos;t stay with
          you. It spreads through the business. As the team grows, the work of coordinating it grows faster than its
          ability to run without you.
        </p>
        <div data-m="stagger" className="grid grid-cols-1 gap-10 border-t border-warm-stone pt-9 md:grid-cols-3">
          {costs.map(([title, text]) => (
            <div key={title}>
              <h3 className="mb-3 font-heading text-[22px] font-normal md:text-[24px]">{title}</h3>
              <p className="text-[15px] leading-[1.75] text-obsidian/70">{text}</p>
            </div>
          ))}
        </div>
        <DiagnosticPanel
          className="mt-16 lg:mt-[72px]"
          title="See where your business still leans on you most, and what it would take to put some of it down."
          note="No preparation required."
        />
      </Section>

      {/* WHY WOMEN */}
      <Section backdrop={<Dusk />} className="bg-[linear-gradient(180deg,#161D29_0%,#060708_100%)] text-ivory">
        <Eyebrow tone="bronze">Why women, and why now</Eyebrow>
        <Heading className="mb-7 max-w-[780px]">As businesses get bigger, fewer are led by women.</Heading>
        <p className="mb-12 max-w-[780px] text-[17px] leading-[1.8] text-warm-stone lg:mb-16">
          Share led by women, by business size.
        </p>
        <dl data-m="rise" className="grid grid-cols-2 gap-px border border-warm-stone/20 bg-warm-stone/20 lg:grid-cols-4">
          {shares.map(([figure, label]) => (
            <div key={figure} className="flex flex-col-reverse bg-ink px-5 py-7 md:px-8 md:py-9">
              <dt className="text-[13px] leading-[1.6] text-warm-stone md:text-[14px]">{label}</dt>
              <dd className="mb-2.5 font-heading text-[38px] leading-none text-bronze md:text-[52px]">
                <CountUp value={figure} />
              </dd>
            </div>
          ))}
        </dl>
        <div data-m="rise" className="mt-10 flex flex-col gap-4 border border-warm-stone/20 px-7 py-7 sm:flex-row sm:items-center sm:gap-10 md:px-9 md:py-8">
          <p className="flex-none font-heading text-[44px] leading-none text-bronze md:text-[52px]">2×</p>
          <p className="text-[15px] leading-[1.75] text-warm-stone md:text-[16px]">
            Each year, about 13.7% of male-led small businesses grow into medium-sized ones. For female-led small
            businesses it&apos;s 6.7%, roughly half as many.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-[88px] lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-5 text-[17px] leading-[1.8] text-warm-stone">
              It isn&apos;t a question of ability. Female-led companies that do scale match the productivity of male-led
              companies, and in some cases exceed it. From our experience, we know a big part of what&apos;s been missing is
              support suited to the stage they&apos;re at.
            </p>
            <p className="mb-5 text-[17px] leading-[1.8] text-warm-stone">
              Female founders face every challenge all founders do. They also lead in a world that wasn&apos;t designed
              with them in mind.
            </p>
            <p className="text-[12px] text-warm-stone/60">Source: The Gender Index Australia, 2026 (sponsored by Westpac).</p>
          </div>
          <LitText
            className="font-heading text-[24px] leading-[1.4] md:text-[30px]"
            parts={[
              { text: "TEL has been built to fill both gaps: experienced support suited to the stage your business is at, " },
              {
                text: "with inner work crafted solely for women to dismantle beliefs, patterns and expectations that can come from leading in today’s world.",
                className: "text-bronze",
              },
            ]}
          />
        </div>
      </Section>

      {/* THREE DIMENSIONS */}
      <Section className="pb-16 md:pb-20 lg:pb-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
            <Eyebrow>The three dimensions</Eyebrow>
            <Heading className="mb-5">One approach, working on three things at once.</Heading>
            <p className={body}>
              The Elevated Leader (TEL) is for female founders of established businesses who want greater choice over
              their involvement in the businesses they&apos;ve built. It works on three dimensions together.
            </p>
          </div>
          <TextLink href="/ecosystem" className="self-start lg:self-auto">
            Explore the ecosystem →
          </TextLink>
        </div>
      </Section>

      {/* One band per lever, staggered: symbol and words swap sides on each band. */}
      {dimensions.map((d, i) => {
        const band = leverBand[d.lever];
        return (
          <Section key={d.title} className={`${band.bg} lg:py-[120px]`}>
            <article className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
              {/* The symbol lockup: metallic symbol, name, matrix and a gold rule, as in the brand set. */}
              <div className={`flex flex-col items-center text-center ${i % 2 ? "md:order-2" : ""}`}>
                <div data-m={d.reveal} className="relative h-[130px] w-full md:h-[170px] lg:h-[190px]">
                  <LeverSymbol lever={d.lever} bare metallic />
                </div>
                <h3
                  className={`mt-8 font-heading text-[22px] font-medium uppercase leading-[1.3] tracking-[0.2em] md:text-[24px] ${band.title}`}
                >
                  {d.title.split(" ")[0]}
                  <br />
                  {d.title.split(" ").slice(1).join(" ")}
                </h3>
                <p className={`mt-2 font-heading text-[19px] italic md:text-[20px] ${band.matrix}`}>{d.matrix}</p>
                <span
                  aria-hidden
                  className="mt-5 block h-px w-14 bg-[linear-gradient(90deg,#AA703A,#F2B784_50%,#AA703A)]"
                />
              </div>
              <div className={`w-full max-w-[460px] justify-self-center ${i % 2 ? "md:order-1" : ""}`}>
                <Kicker tone={band.kicker}>{d.label}</Kicker>
                <p className={`text-[15px] leading-[1.75] ${band.text}`}>{d.text}</p>
              </div>
            </article>
          </Section>
        );
      })}

      <Section className="py-16 md:py-20 lg:py-24">
        <p data-m="rise" className="mx-auto max-w-[860px] text-center font-heading text-[22px] italic leading-[1.45] text-rosewood md:text-[26px]">
          You&apos;ve already proven you can build a business. The next challenge is building one that doesn&apos;t need
          you at the centre of everything.
        </p>
      </Section>

      {/* PROOF */}
      <Section backdrop={<Dusk />} className="bg-deep-slate text-ivory lg:py-[130px]" containerClassName="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Eyebrow tone="bronze">How businesses run</Eyebrow>
          <p className="mb-7 font-heading text-[30px] italic leading-[1.25] md:text-[38px]">
            &ldquo;I&apos;d reached the point where I was self-destructing.&rdquo;
          </p>
          <p className="mb-5 text-[17px] leading-[1.8] text-warm-stone">
            One owner we coached was working 70–90 hours a week, sometimes more, for a business generating little to no
            profit. Two years later: 20–30 hours a week and just over $500,000 net profit. They can now &ldquo;leave work at
            work, switch off and go home.&rdquo;
          </p>
          <p className="mb-9 text-[13px] leading-[1.7] text-warm-stone/70">
            One owner, one business, two years. These results show what we&apos;ve seen, not what any business should
            expect.
          </p>
          <p className="mb-5 font-heading text-[20px] italic md:text-[22px]">
            Wondering what this could look like in your business?
          </p>
          <Button href={CTA_LINKS.diagnostic}>See where my business leans on&nbsp;me&nbsp;→</Button>
          <p className="mt-4 text-[13px] leading-[1.6] text-warm-stone/75">
            Freedom By Design Diagnostic · 10 minutes · Complimentary · Results on screen
          </p>
          <TextLink href="/our-experience" tone="bronze" className="mt-7 inline-block">
            Read the case studies →
          </TextLink>
        </div>
        <CaseStats
          stats={[
            { label: "Working week", before: "70–90 hrs", after: "20–30 hrs" },
            { label: "Turnover", before: "$600–700k", after: "$2.5M" },
            { label: "Net profit", before: "Little to none", after: "$500k+" },
          ]}
        />
      </Section>

      {/* VOICE */}
      <Section className="bg-sand text-center lg:py-[120px]" containerClassName="max-w-[860px]">
        <Eyebrow className="md:mb-7">How women lead · The fruits of elevating your self</Eyebrow>
        <figure data-m="rise">
          <blockquote className="mb-5 font-heading text-[24px] italic leading-[1.45] text-rosewood md:text-[32px]">
            &ldquo;The process helped surface limiting beliefs I didn&apos;t even know I had. I&apos;ve let go of
            perfectionism and multi-tasking, which were holding me back.&rdquo;
          </blockquote>
          <figcaption className="mb-8 text-[13px] font-semibold tracking-[0.16em] text-obsidian/60">— KELLIE</figcaption>
        </figure>
        <TextLink href="/our-experience">More in their words →</TextLink>
      </Section>

      {/* POSSIBLE */}
      <Section containerClassName="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>What becomes possible</Eyebrow>
          <Heading className="mb-7">What becomes possible when it no longer all rests on you?</Heading>
          <p className={`${body} mb-7`}>
            A business where capable people make more of the decisions, guided by clear direction and agreed principles,
            and where it can learn and improve without you interpreting and coordinating every change.
          </p>
          <div data-m="stagger" className="mb-7 space-y-1.5 font-heading text-[22px] md:text-[24px]">
            <p>You remain the leader.</p>
            <p>Your ambition remains.</p>
            <p>Your standards remain.</p>
          </div>
          <p className={body}>But the responsibilities that never needed to be yours finally have somewhere else to go.</p>
        </div>
        <div data-m="stagger" className="flex flex-col gap-6">
          {possibilities.map((p) => (
            <p key={p} className="border-b border-warm-stone pb-6 text-[16px] leading-[1.75] text-obsidian/75 md:text-[17px]">
              {p}
            </p>
          ))}
          <p className="font-heading text-[22px] italic text-rosewood md:text-[24px]">
            What you do with the freedom is yours to decide.
          </p>
          <p className="text-[15px] leading-[1.75] text-obsidian/70">
            We believe greater freedom lets founders make more intentional choices, including how they contribute to their
            team, their community and causes beyond their own business.
          </p>
        </div>
      </Section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden py-28 text-center text-ivory lg:py-[180px]">
        <div data-m-parallax="0.15" className="absolute inset-x-0 -inset-y-[20%]">
          <Image
            src="/images/editorial-webp/editorial-relief-atmosphere.webp"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-obsidian/65" />
        <Container className="relative max-w-[780px]">
          <Eyebrow tone="gold" className="tracking-[0.18em]">
            One question worth asking
          </Eyebrow>
          <Heading className="mb-6 text-[32px] md:text-[40px] lg:text-[46px] lg:leading-[1.18]">
            Which responsibilities, decisions or standards still heavily depend on me, and which genuinely need to?
          </Heading>
          <p className="mb-11 text-[17px] leading-[1.8] text-sand">
            The Diagnostic helps you answer it in no more than 10 minutes.
            <br />
            See where your business still leans on you most, and what it would take to put some of it down.
          </p>
          <Button href={CTA_LINKS.diagnostic} className="md:px-[34px] md:py-[19px]">
            Get my Freedom By Design results&nbsp;→
          </Button>
        </Container>
      </section>
    </>
  );
}
