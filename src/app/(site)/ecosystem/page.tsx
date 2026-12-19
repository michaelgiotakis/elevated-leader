import type { Metadata } from "next";
import Image from "next/image";
import { HERO_BLUR } from "@/lib/images";
import { DimensionPanel } from "@/components/sections/DimensionPanel";
import { EcosystemDiagram } from "@/components/sections/EcosystemDiagram";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LeverSymbol } from "@/components/ui/LeverSymbol";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Kicker } from "@/components/ui/Eyebrow";
import { Heading, PageTitle } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { CTA_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Ecosystem",
  description:
    "How The Elevated Leader works: one connected approach to how you lead, how your business is designed and how it runs, for established female founders.",
  alternates: { canonical: "/ecosystem" },
};

const body = "text-[16px] leading-[1.8] md:text-[17px]";

const scenarios = [
  {
    title: "Consider a founder who wants her team to own more of the outcomes.",
    text: "She decides to delegate more responsibility. But roles are unclear, standards are inconsistent and nobody's sure who can decide what. Her team is expected to own outcomes without the clarity, capability or authority to deliver them. Uncertainty grows, and decisions continue returning to the founder.",
    close: "The problem isn't a lack of willingness to delegate. The business isn't yet set up for her team to take ownership.",
  },
  {
    title: "Now consider the opposite situation.",
    text: "Responsibilities have been defined. Processes have improved. Everyone knows what they can decide on their own, and team members have developed the necessary capabilities. But when an unfamiliar challenge emerges, the founder immediately takes control. She resolves it herself, and the team never gets to use the judgement it has built.",
    close: "The structure has improved, but old habits keep pulling the work back to her.",
  },
];

const dimensionLinks = [
  { lever: "self" as const, label: "01 · How you lead", title: "Elevate Your Self", text: "Become the leader who builds a business that carries more." },
  { lever: "structure" as const, label: "02 · How the business is designed", title: "Streamline Your Structure", text: "Design a business that supports the future you want." },
  { lever: "leverage" as const, label: "03 · How the business runs", title: "Unlock Your Leverage", text: "Build a business that can operate, own and improve without you." },
];

const selfElements = [
  ["Identity", "Perception", "Recognise and change the subconscious beliefs, interpretations and habits that shape how you lead."],
  ["Capacity", "Presence", "Build the energy and steadiness to think clearly, decide well and recover when the pressure rises."],
  ["Judgement", "Intelligence", "Establish clear principles that guide leadership decisions. Instead of wrestling with every decision from scratch, you have principles to lean on."],
];

const structureElements = [
  ["Direction", "Alignment", "Decide the future you want, and shape the business so it can carry you there.", "This means choosing a destination, choosing the business model that suits it and setting principles for what you will and won't do."],
  ["Concentration", "Precision", "Work out which offers and activities truly deserve your business's time and money.", "An offer generating greater revenue or gross profit isn't necessarily the stronger commercial choice."],
  ["Visibility", "Clarity", "Develop a clearer understanding of what's happening across the business.", "See how the business is really doing, spot what's holding it back, and act on what you know instead of chasing every detail yourself."],
];

const leverageElements = [
  ["Reliable execution", "Flow", "Make regular work easy to see, easy to repeat, clearly owned and easy to put right when it goes wrong.", "Clarify how important work moves through the business, who owns it, what good looks like and what happens when something goes wrong.", "The business operates reliably."],
  ["Shared ownership", "Empower", "Build a team that can take responsibility and act on it without you.", "Give people clear roles, help them grow, and trust them with decisions that match their responsibility and judgement.", "The business owns its outcomes."],
  ["Continuous learning", "Harmonise", "Create a way for what people notice on the ground to shape how the business works, without every improvement passing through you.", "The aim isn't constant change. It's noticing what matters, weighing up ideas and making agreed changes, without you being the only one who makes sense of what the business learns.", "The business keeps improving."],
];

const offerRows: [string, string, string, boolean][] = [
  ["Gross profit", "$4,000", "$3,000", false],
  ["Delivery hours", "40", "15", false],
  ["Gross profit per delivery hour", "$100", "$200", true],
  ["Founder delivery hours", "2", "8", true],
];

// What changes, row by row: while the founder holds it, then once the business does.
const changes = [
  ["Decisions keep returning to you.", "Decisions are made at the right level."],
  ["You protect and maintain standards.", "Standards are understood and owned across the team."],
  ["You resolve recurring problems.", "Recurring problems are resolved without reaching you."],
  ["Improvement waits for your involvement.", "The business learns and improves without waiting for you."],
  ["Growth increases what you carry.", "Growth increases what the business can carry."],
];

export default function EcosystemPage() {
  return (
    <>
      {/* HERO. Below lg the photograph sits above the words, so they never cross her face. */}
      <section className="relative flex min-h-[560px] items-end overflow-hidden bg-obsidian text-ivory lg:min-h-[680px]">
        <div className="absolute inset-x-0 top-0 h-[250px] md:h-[460px] lg:h-full">
          <Image
            src="/images/editorial-webp/ecosystem-founder-hero.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={HERO_BLUR}
            unoptimized
            sizes="100vw"
            className="object-cover object-[right_30%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,8,0)_55%,#060708_100%)] lg:bg-[linear-gradient(90deg,rgba(6,7,8,0.88)_0%,rgba(6,7,8,0.6)_42%,rgba(6,7,8,0)_72%),linear-gradient(180deg,rgba(6,7,8,0)_70%,#060708_100%)]" />
        </div>
        <Container className="m-hero relative pb-16 pt-[232px] md:pt-[430px] lg:pb-20 lg:pt-32">
          <Eyebrow tone="bronze" className="md:mb-6">The Elevated Leader Ecosystem</Eyebrow>
          <PageTitle className="mb-6 max-w-[860px]">Build a business that can carry more</PageTitle>
          <p className="mb-5 max-w-[640px] font-heading lg:max-w-[540px] xl:max-w-[640px] text-[19px] italic leading-[1.5] text-muted-rose md:text-[22px]">
            An ecosystem designed to build yours, so you have greater choice over what you carry.
          </p>
          <p className="mb-10 max-w-[620px] lg:max-w-[540px] xl:max-w-[620px] text-[16px] leading-[1.8] text-warm-stone md:text-[17px]">
            Develop the leader. Design the business. Embed capability. Created specifically for established female founders.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-[18px]">
            <Button href={CTA_LINKS.diagnostic}>See where my business leans on&nbsp;me&nbsp;→</Button>
            <p className="mb-2 text-[13px] leading-[1.6] text-warm-stone/75 sm:order-last sm:mb-0 sm:basis-full">
              Freedom By Design Diagnostic · 10 minutes · Complimentary · Results on screen
            </p>
            <Button href="#how-it-works" variant="ghost">
              See how it works
            </Button>
          </div>
        </Container>
      </section>

      {/* THE PROBLEM */}
      <Section>
        <div className="max-w-[860px]">
          <Heading className="mb-8">Improving the parts doesn&apos;t change who&apos;s at the centre</Heading>
          <div className={`${body} max-w-[720px] space-y-5 text-pretty text-obsidian/75`}>
            <p>You&apos;ve built something that works: capable people, established processes, loyal clients.</p>
            <p>
              You may also have tried the usual fixes. A key hire, a new system, a delegation course. Each helped for a
              while. Yet decisions, standards and problems still find their way back to you.
            </p>
            <p>
              That isn&apos;t a failure of effort. How you lead, how your business is designed and how it runs shape one
              another, so improving one in isolation rarely holds.
            </p>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:mt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div className="relative aspect-[6/5] overflow-hidden rounded">
            <EditorialImage src="/images/editorial-webp/ecosystem-rainforest.webp" alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p data-m="rise" className="mb-8 font-heading text-[24px] leading-[1.4] md:text-[30px]">
              A rainforest&apos;s strength comes from how its parts sustain one another. Your business works the same way.
            </p>
            <p data-m="rise" className="border-l-2 border-muted-rose/60 pl-6 font-heading text-[19px] italic leading-[1.5] text-rosewood md:text-[21px]">
              The goal isn&apos;t only for you to become more capable. It&apos;s for your business to become more capable in
              its own right.
            </p>
          </div>
        </div>
      </Section>

      {/* THE ECOSYSTEM */}
      <Section id="how-it-works" className="scroll-mt-16 bg-sand">
        <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-2 lg:gap-20">
          <Heading>What we&apos;ve designed, and what you&apos;ll build</Heading>
          <div className={`${body} space-y-5 text-pretty text-obsidian/75`}>
            <p>
              At The Elevated Leader (TEL), we work on three things as one: how you lead as a woman in business, how your
              business is designed, and how well your team can run it. Nine connected elements sit at the core.
            </p>
            <p>
              They&apos;re there to help you build an ecosystem of your own: a business where people, decisions and ways of
              working support each other, so more of the weight is shared.
            </p>
            <p className="font-heading text-[20px] italic leading-[1.5] text-rosewood md:text-[22px]">
              The aim isn&apos;t reliance on us. It&apos;s a business that relies less on any one person, including you.
            </p>
          </div>
        </div>
        <EcosystemDiagram />
      </Section>

      {/* IN ACTION */}
      <Section className="bg-obsidian text-ivory lg:py-[130px]">
        <div className="mb-12 max-w-[800px] lg:mb-16">
          <Heading className="mb-6">Nothing in an ecosystem works alone</Heading>
          <p className={`${body} text-warm-stone`}>
            Delegate more without clear roles and agreement on who decides what, and decisions keep returning to you.
            Define the roles but step in whenever your team hits uncertainty, and the dependency stays.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {scenarios.map((s) => (
            <div key={s.title} className="rounded-md border border-warm-stone/20 p-7 md:p-11">
              <p className="mb-5 font-heading text-[22px] leading-[1.3] md:text-[26px]">{s.title}</p>
              <p className="mb-3.5 text-[15px] leading-[1.8] text-warm-stone">{s.text}</p>
              <p className="text-[15px] leading-[1.8]">{s.close}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-16 max-w-[900px] text-center font-heading text-[24px] leading-[1.4] md:mt-[72px] md:text-[32px]">
          Without leadership development, structure gets undermined.{" "}
          <span className="text-bronze">Without structure, leadership development leaves the dependency intact.</span>
        </p>
        <p className="mx-auto mt-7 max-w-[760px] text-center text-[16px] leading-[1.8] text-warm-stone md:text-[17px]">
          And even when both improve, the business still needs to execute reliably, share ownership and learn from
          experience. That&apos;s why TEL works on all three together.
        </p>
        <p className="mt-12 text-center text-[16px] leading-[2] text-warm-stone">
          Recognise either founder?{" "}
          <TextLink href={CTA_LINKS.diagnostic} tone="bronze" className="ml-1 leading-[1.5]">
            See where your business leans on you most&nbsp;→
          </TextLink>
        </p>
      </Section>

      {/* THE THREE DIMENSIONS */}
      <Section className="lg:py-[130px]">
        <div className="mb-12 max-w-[860px] lg:mb-16">
          <Eyebrow>The three dimensions</Eyebrow>
          <Heading size="md" className="mb-6 lg:leading-[1.25]">Three dimensions. One approach.</Heading>
          <p className="font-heading text-[20px] italic leading-[1.5] text-rosewood md:text-[24px]">
            Not simply more people. Not simply better processes. And not simply becoming a more capable founder. The next
            stage of your business needs all three, developing together.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-px border border-warm-stone bg-warm-stone md:grid-cols-3">
          {dimensionLinks.map((d) => (
            <a key={d.lever} href={`#${d.lever}`} className="group flex flex-col bg-ivory px-7 py-9 transition-colors duration-200 hover:bg-sand md:px-8 md:py-10">
              <span className="relative mb-7 block h-[72px] w-[84px]">
                <LeverSymbol lever={d.lever} bare metallic />
              </span>
              <Kicker>{d.label}</Kicker>
              <p className="mb-2 font-heading text-[24px] md:text-[26px]">{d.title}</p>
              <p className="mb-6 text-[15px] leading-[1.7] text-obsidian/70">{d.text}</p>
              <p className="mt-auto text-[15px] font-semibold text-rosewood">
                Explore <span aria-hidden="true">↓</span>
              </p>
            </a>
          ))}
        </div>
      </Section>

      {/* 01 SELF */}
      <Section id="self" className="scroll-mt-16 bg-navy bg-[radial-gradient(ellipse_at_28%_30%,#323847_0%,#161D29_75%)] text-ivory">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="flex flex-col items-center">
            <div data-m="focus" className="relative h-[170px] w-full md:h-[230px] lg:h-[270px]">
              <LeverSymbol lever="self" bare metallic />
            </div>
            <p className="mt-8 font-heading text-[20px] italic md:text-[22px] text-warm-stone">The Ascension Matrix</p>
            <span aria-hidden className="mt-5 block h-px w-14 bg-[linear-gradient(90deg,#AA703A,#F2B784_50%,#AA703A)]" />
          </div>
          <div>
            <Eyebrow tone="rose">The first dimension · How you lead</Eyebrow>
            <Heading size="xl" className="mb-4">Elevate Your Self</Heading>
            <p className="mb-7 text-balance font-heading text-[20px] italic text-blush md:text-[24px]">
              Become the leader who builds a business that carries more.
            </p>
            <p className={`${body} mb-5 text-sand`}>
              A business takes its cue from the person leading it. Not only from what you know, but from how you read
              situations, handle pressure and use judgement. Under pressure, most of us fall back on what&apos;s familiar:
            </p>
            <ul className="mb-6 flex flex-col gap-2.5 text-[15px] leading-[1.6] text-warm-stone">
              <li>— Taking control when others could take ownership.</li>
              <li>— Overcommitting to meet everyone&apos;s expectations.</li>
              <li>— Letting urgent demands crowd out important priorities.</li>
              <li>— Or hesitating on decisions because the stakes feel personal.</li>
            </ul>
            <p className="font-heading text-[19px] italic text-muted-rose md:text-[20px]">
              Over time, these patterns shape what the business learns to expect.
            </p>
            <p className="mt-6 text-[15px] leading-[1.75] text-sand">
              The patterns are human. The pressures behind them often aren&apos;t the same. Many women in business have
              learned to over-prepare to be taken seriously, to keep everyone comfortable, to carry the business and the
              home at once, and to treat rest as something to be earned. Elevate Your Self is built around those
              pressures, not adapted from programs designed for men.
            </p>
          </div>
        </div>
        <DimensionPanel sectionId="self" name="Elevate Your Self" className="text-gold">
          <div className="mt-12 grid grid-cols-1 gap-8 border-y border-warm-stone/25 py-10 lg:mt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-12">
            <p className="font-heading text-[24px] leading-[1.35] md:text-[28px]">
              Knowing what to do isn&apos;t the same as being able to do it consistently.
            </p>
            <p className="text-[16px] leading-[1.8] text-sand">
              When something feels uncomfortable, such as delegating, letting go of a decision or holding a boundary, people
              tend to move away from it, however clearly they know what to do. Lasting change comes from working with the
              subconscious beliefs and feelings behind that response. We use memory reconsolidation, a process that helps the
              brain update old beliefs, so change doesn&apos;t rely on willpower.
            </p>
          </div>

          <Eyebrow tone="rose" className="mb-6 mt-16 tracking-[0.14em]">
            Elevate Your Self develops three connected elements of leadership
          </Eyebrow>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {selfElements.map(([label, title, text]) => (
              <div key={title} className="rounded-md bg-ivory/[0.06] p-8 md:p-9">
                <Kicker tone="rose">{label}</Kicker>
                <h3 className="mb-3.5 font-heading text-[28px] font-normal md:text-[30px]">{title}</h3>
                <p className="text-[15px] leading-[1.75] text-warm-stone">{text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-16 max-w-[860px] text-balance text-center font-heading text-[22px] italic leading-[1.45] md:mt-[72px] md:text-[26px]">
            Elevate Your Self develops the leader, not so she can carry everything more effectively, but so she can lead a
            business that carries more on its own.
          </p>
          <p className="mx-auto mt-6 max-w-[760px] text-balance text-center font-heading text-[19px] italic leading-[1.45] text-muted-rose md:text-[21px]">
            You stop bracing for every decision, and lead from steadiness instead of pressure.
          </p>
        </DimensionPanel>
      </Section>

      {/* 02 STRUCTURE */}
      <Section id="structure" className="scroll-mt-16 bg-sand bg-[radial-gradient(ellipse_at_72%_30%,#F6F1E9_0%,#E9E0D3_55%,#D4C7B7_100%)]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="order-2 lg:order-1">
            <Eyebrow>The second dimension · How the business is designed</Eyebrow>
            <Heading size="xl" className="mb-4">Streamline Your Structure</Heading>
            <p className="mb-7 text-balance font-heading text-[20px] italic text-rosewood md:text-[24px]">
              Design a business that supports the future you want.
            </p>
            <p className={`${body} text-obsidian/70`}>
              Without deliberate design, a business can grow and still become harder to lead, and harder to live with.
              Streamline Your Structure works on three connected elements.
            </p>
          </div>
          <div className="flex flex-col items-center order-1 lg:order-2">
            <div data-m="build" className="relative h-[170px] w-full md:h-[230px] lg:h-[270px]">
              <LeverSymbol lever="structure" bare metallic />
            </div>
            <p className="mt-8 font-heading text-[20px] italic md:text-[22px] text-obsidian/75">The Stability Matrix</p>
            <span aria-hidden className="mt-5 block h-px w-14 bg-[linear-gradient(90deg,#AA703A,#F2B784_50%,#AA703A)]" />
          </div>
        </div>
        <DimensionPanel sectionId="structure" name="Streamline Your Structure" className="text-rosewood">
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16">
            {structureElements.map(([label, title, lead, text]) => (
              <div key={title} className="rounded-md bg-ivory p-8 md:p-10">
                <Kicker>{label}</Kicker>
                <h3 className="mb-3.5 font-heading text-[28px] font-normal md:text-[30px]">{title}</h3>
                <p className="mb-3.5 text-[15px] leading-[1.75] text-obsidian/70">{lead}</p>
                <p className="text-[15px] leading-[1.75] text-obsidian/60">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-md bg-ivory p-7 md:p-10">
              <Kicker className="mb-4">Precision · A basic example, comparing two offers</Kicker>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-obsidian text-[12px] tracking-[0.12em] text-obsidian/60">
                      <th scope="col" className="py-3 pr-4 font-semibold">MEASURE</th>
                      <th scope="col" className="px-4 py-3 font-semibold">OFFER A</th>
                      <th scope="col" className="px-4 py-3 font-semibold">OFFER B</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offerRows.map(([measure, a, b, highlight], i) => (
                      <tr key={measure} className={i < offerRows.length - 1 ? "border-b border-warm-stone" : ""}>
                        <th scope="row" className={`py-3 pr-4 text-left ${i === offerRows.length - 1 ? "font-semibold" : "font-normal"}`}>
                          {measure}
                        </th>
                        <td className="px-4 py-3">{a}</td>
                        <td className={`px-4 py-3 ${highlight ? "font-heading text-[20px] text-rosewood" : ""}`}>{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mb-2.5 mt-5 text-[14px] leading-[1.75] text-obsidian/70">
                Offer B earns twice as much gross profit per delivery hour. If the same team spent the same hours on Offer B
                instead of Offer A, gross profit would double, provided there is demand to fill them.
              </p>
              <p className="mb-2.5 text-[14px] leading-[1.75] text-obsidian/70">
                Now look at the last row, the one comparisons often leave out: how many of those hours are yours. Offer B
                earns twice as much per hour but needs four times as much of your time, so it deepens the dependency.
              </p>
              <p className="text-[12px] leading-[1.7] text-obsidian/55">
                These are illustrative figures only. Neither offer is automatically better: demand, delivery complexity,
                strategic fit, sustainability and your own time all matter.
              </p>
            </div>
            <div id="selling-story" className="scroll-mt-28 rounded-md bg-ivory p-7 md:p-10">
              <Kicker className="mb-4">Redesigning how the business generates revenue</Kicker>
              <p className="mb-3.5 font-heading text-[38px] text-rosewood md:text-[44px]">95% → 50%</p>
              <p className="mb-3.5 text-[15px] leading-[1.75] text-obsidian/70">
                In one established business we helped lead, the founder generated 95% of sales for a core offering, primarily
                through live events. The team contributed just 5%.
              </p>
              <p className="mb-6 text-[15px] leading-[1.75] text-obsidian/70">
                We set clear commercial targets, built a repeatable sales process and worked with the marketing team to create
                a second sales channel beyond the founder&apos;s events. Within 12 months, sales were split evenly. That freed
                him to focus on higher-value company priorities.
              </p>
              <div className="mb-2 flex h-3 overflow-hidden rounded-full" role="img" aria-label="Sales split: founder 50%, team 50%">
                <div className="w-1/2 bg-rosewood" />
                <div className="w-1/2 bg-rule" />
              </div>
              <p className="mb-5 text-[12px] text-obsidian/60">Founder 50% · Team 50%</p>
              <p className="font-heading text-[17px] italic leading-[1.5] text-rosewood">
                The business had changed not only how much revenue it generated, but how that revenue was generated.
              </p>
              <p className="mt-5 text-[12px] leading-[1.7] text-obsidian/65">
                One business, 12 months. These results show what we&apos;ve seen, not what any business should expect.
              </p>
            </div>
          </div>
          <p className="mx-auto mt-16 max-w-[860px] text-balance text-center font-heading text-[22px] italic leading-[1.45] text-rosewood md:mt-[72px] md:text-[26px]">
            Streamline Your Structure turns your intent into a business that is deliberately designed, commercially focused
            and easier to understand and lead.
          </p>
          <p className="mx-auto mt-6 max-w-[760px] text-balance text-center font-heading text-[19px] italic leading-[1.45] text-obsidian/70 md:text-[21px]">
            You know what to say yes to, what to say no to, and why.
          </p>
        </DimensionPanel>
      </Section>

      {/* 03 LEVERAGE */}
      <Section id="leverage" className="scroll-mt-16 bg-obsidian bg-[radial-gradient(ellipse_at_28%_30%,#1B1D21_0%,#060708_75%)] text-ivory">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="flex flex-col items-center">
            <div data-m="sweep" className="relative h-[170px] w-full md:h-[230px] lg:h-[270px]">
              <LeverSymbol lever="leverage" bare metallic />
            </div>
            <p className="mt-8 font-heading text-[20px] italic md:text-[22px] text-ivory/80">The Freedom Matrix</p>
            <span aria-hidden className="mt-5 block h-px w-14 bg-[linear-gradient(90deg,#AA703A,#F2B784_50%,#AA703A)]" />
          </div>
          <div>
            <Eyebrow tone="gold">The third dimension · How the business runs</Eyebrow>
            <Heading size="xl" className="mb-4">Unlock Your Leverage</Heading>
            <p className="mb-7 text-balance font-heading text-[20px] italic text-gold md:text-[24px]">
              Build a business that can operate, own and improve without you.
            </p>
            <p className={`${body} text-sand`}>
              Hiring more people doesn&apos;t, on its own, mean less lands on you. Sometimes it means more. More people can
              get more done, but they don&apos;t automatically make the business less reliant on you.
            </p>
          </div>
        </div>
        <DimensionPanel sectionId="leverage" name="Unlock Your Leverage" className="text-gold">
          <p className={`${body} mx-auto mt-12 max-w-[860px] text-sand lg:mt-16`}>
            People need reliable ways of working. They need clear responsibilities, proper training and agreed standards.
            They need the skill to make sound decisions, and the authority to act without checking with you first. And the
            business needs a way to learn from experience without sending every issue and improvement back to the
            founder.
          </p>
          <Eyebrow tone="gold" className="mb-6 mt-14 tracking-[0.14em]">
            Unlock Your Leverage works on three connected elements
          </Eyebrow>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {leverageElements.map(([label, title, lead, text, outcome]) => (
              <div key={title} className="flex flex-col rounded-md border border-sand/30 p-8 md:p-9">
                <Kicker tone="gold">{label}</Kicker>
                <h3 className="mb-3.5 font-heading text-[28px] font-normal md:text-[30px]">{title}</h3>
                <p className="mb-3 text-[15px] leading-[1.75] text-sand">{lead}</p>
                <p className="mb-5 text-[14px] leading-[1.75] text-sand/80">{text}</p>
                <p className="mt-auto font-heading italic text-gold">{outcome}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-16 max-w-[760px] text-balance text-center font-heading text-[19px] italic leading-[1.45] text-gold md:mt-[72px] md:text-[21px]">
            You take the week away and come back to a business that kept moving.
          </p>
        </DimensionPanel>
      </Section>

      {/* HOW THEY BUILD */}
      <Section containerClassName="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>How they build on each other</Eyebrow>
          <Heading className="mb-7">The aim isn&apos;t to make the founder better at carrying everything.</Heading>
          <p className={`${body} mb-[18px] text-obsidian/75`}>
            How you lead shapes how the business is designed. That design builds capability into your team, and each keeps
            growing with the others. The changes that suit a business depend on its starting point, its people, how it
            operates and what you want from it.
          </p>
          <p className="font-heading text-[20px] italic leading-[1.45] text-rosewood md:text-[22px]">
            It&apos;s to help create a business that no longer requires her to.
          </p>
        </div>
        <div>
          <ol className="relative flex flex-col items-stretch gap-2.5 pr-12 text-center md:pr-16" aria-label="How the three dimensions build on each other">
            {["How you lead", "How the business is designed", "How the business runs"].map((step) => (
              <li key={step} className="flex flex-col gap-2.5">
                <span className="flex h-[76px] items-center justify-center rounded border border-warm-stone px-4 font-heading text-[19px] leading-[1.25] md:text-[22px]">{step}</span>
                <span aria-hidden="true" className="h-[26px] text-[20px] leading-[26px] text-bronze">↓</span>
              </li>
            ))}
            <li className="text-balance rounded bg-navy p-6 font-heading text-[20px] italic text-ivory md:text-[24px]">
              A business that carries more without you
            </li>
            {/* The way back: how the business runs feeds how you lead. Spans the middle of step 1 to the middle of step 3. */}
            <li aria-hidden="true" className="absolute right-0 top-[38px] h-[245px] w-12 md:w-16">
              <svg viewBox="0 0 64 245" preserveAspectRatio="none" className="h-full w-full">
                <path d="M6 244C78 232 78 14 8 2" fill="none" stroke="#B8864C" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg viewBox="0 0 12 12" className="absolute -top-[5px] left-[3px] h-3 w-3">
                <path d="M11 1L2 5l7 6" fill="none" stroke="#B8864C" strokeWidth="1.5" />
              </svg>
            </li>
          </ol>
          <p className="mt-5 pr-12 text-center font-heading text-[17px] italic text-rosewood md:pr-16">Each strengthens the others.</p>
        </div>
      </Section>

      {/* WHAT CHANGES */}
      <Section className="bg-sand">
        <div className="mb-12 max-w-[820px] lg:mb-16">
          <Eyebrow>What changes</Eyebrow>
          <Heading>From capability you hold to capability your business holds</Heading>
        </div>
        <table className="block w-full text-left md:table md:table-fixed md:border-collapse">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr>
              <th scope="col" className="pb-5 pr-10 align-bottom text-[12px] font-semibold uppercase tracking-[0.16em] text-obsidian/65">
                When capability is concentrated
              </th>
              <th scope="col" className="rounded-t-md bg-ivory px-10 pb-5 pt-8 text-[12px] font-semibold uppercase tracking-[0.16em] text-rosewood">
                When capability is embedded
              </th>
            </tr>
          </thead>
          <tbody className="block space-y-4 md:table-row-group">
            {changes.map(([before, after]) => (
              <tr key={before} className="block overflow-hidden rounded-md max-md:bg-ivory md:table-row">
                <td className="block px-6 pb-2 pt-6 text-[16px] leading-[1.6] text-obsidian/65 md:table-cell md:border-t md:border-rule md:px-0 md:py-6 md:pr-10 md:text-[17px]">
                  {before}
                  <span aria-hidden="true" className="mt-2 block text-[18px] leading-none text-bronze md:hidden">↓</span>
                </td>
                <td className="block px-6 pb-6 font-heading text-[20px] leading-[1.4] md:table-cell md:border-t md:border-warm-stone md:bg-ivory md:px-10 md:py-6 md:text-[22px]">
                  {after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p data-m="rise" className="mx-auto mt-14 max-w-[820px] text-balance text-center font-heading text-[22px] italic leading-[1.45] text-rosewood md:mt-[72px] md:text-[28px]">
          You remain the leader. More of what you take on becomes your choice.
        </p>
      </Section>

      {/* DESIGNED TO EVOLVE */}
      <Section containerClassName="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <Heading className="mb-7">Your business will change. Your development can evolve with it.</Heading>
          <div className={`${body} space-y-5 text-pretty text-obsidian/75`}>
            <p>
              The business you lead today may look very different in three years. Your team, priorities and ambitions will
              move.
            </p>
            <p>You don&apos;t need to address every system at once or rebuild capability you already have.</p>
            <p>
              The nine elements are the foundation. Training in areas such as customer acquisition, AI implementation and
              financial literacy can be added when your business needs it.
            </p>
          </div>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded">
          <EditorialImage src="/images/editorial-webp/ecosystem-terrace.webp" alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-[linear-gradient(180deg,#323847_0%,#161D29_100%)] text-center text-ivory" containerClassName="max-w-[820px]">
        <Eyebrow tone="gold" className="md:mb-6">One question worth asking</Eyebrow>
        <Heading className="mb-7">How much of your business depends on you, and how much needs to?</Heading>
        <p className="mb-10 text-[17px] leading-[1.8] text-sand">
          The 10-minute Diagnostic highlights where your leadership, structure and organisational capability may be creating
          unnecessary dependence, and where your development could begin.
        </p>
        <Button href={CTA_LINKS.diagnostic} className="md:px-[34px] md:py-[19px]">
          Get my Freedom By Design results&nbsp;→
        </Button>
        <p className="mt-4 text-[13px] leading-[1.6] text-warm-stone/80">Complimentary. No preparation required.</p>
        <TextLink href="/our-experience" tone="bronze" className="mt-9 border-gold/60 text-gold">
          See it in practice&nbsp;→
        </TextLink>
        <p className="mt-12 font-heading text-[20px] italic text-warm-stone">Freedom by Design.</p>
      </Section>
    </>
  );
}
