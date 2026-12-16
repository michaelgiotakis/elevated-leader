import type { Metadata } from "next";
import Image from "next/image";
import { HERO_BLUR } from "@/lib/images";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Kicker } from "@/components/ui/Eyebrow";
import { Heading, PageTitle } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { CTA_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Method",
  description:
    "Improving the parts doesn't change who's at the centre. TEL works on how you lead, how the business is designed and how it runs, together.",
  alternates: { canonical: "/method" },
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
  { href: "#self", label: "01 · How you lead", title: "Elevate Your Self", text: "Become the leader who builds a business that carries more." },
  { href: "#structure", label: "02 · How the business is designed", title: "Streamline Your Structure", text: "Design a business that supports the future you want." },
  { href: "#leverage", label: "03 · How the business runs", title: "Unlock Your Leverage", text: "Build a business that can operate, own and improve without you." },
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

export default function MethodPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[560px] items-end overflow-hidden text-ivory lg:min-h-[640px]">
        <Image
          src="/images/editorial-webp/method-hero-editorial.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          blurDataURL={HERO_BLUR}
          unoptimized
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,8,0.25)_0%,rgba(6,7,8,0.6)_50%,#060708_100%)]" />
        <Container className="m-hero relative pb-16 pt-32 lg:pb-24">
          <Eyebrow tone="bronze" className="md:mb-6">What makes our approach effective</Eyebrow>
          <PageTitle className="mb-6 max-w-[860px]">Improving the parts doesn&apos;t change who&apos;s at the centre.</PageTitle>
          <p className="mb-5 max-w-[680px] font-heading text-[19px] italic leading-[1.5] text-muted-rose md:text-[22px]">
            You&apos;ve probably tried fixing parts of this already: a new hire, a new system, a course on delegation. It
            helped, for a while. Here&apos;s why it rarely lasts.
          </p>
          <p className="max-w-[680px] text-[17px] leading-[1.8] text-warm-stone md:text-[19px]">
            Delegate more without clear roles and agreement on who decides what, and decisions keep returning to you.
            Define the roles but step in whenever your team hits uncertainty, and the dependency stays.
          </p>
        </Container>
      </section>

      {/* SCENARIOS */}
      <Section className="bg-obsidian pt-6 text-ivory md:pt-8 lg:pb-[130px] lg:pt-10">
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
      </Section>

      {/* THE THREE DIMENSIONS */}
      <Section className="lg:py-[130px]">
        <div className="mb-12 max-w-[860px] lg:mb-16">
          <Eyebrow>The three dimensions</Eyebrow>
          <Heading size="md" className="mb-6 lg:leading-[1.25]">The next stage needs something different.</Heading>
          <p className="font-heading text-[20px] italic leading-[1.5] text-rosewood md:text-[24px]">
            Not simply more people. Not simply better processes. And not simply becoming a more capable founder. TEL works
            on three dimensions together.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-px border border-warm-stone bg-warm-stone md:grid-cols-3">
          {dimensionLinks.map((d) => (
            <a key={d.href} href={d.href} className="group bg-ivory px-7 py-8 transition-colors duration-200 hover:bg-sand md:px-8 md:py-9">
              <Kicker>{d.label}</Kicker>
              <p className="mb-2 font-heading text-[24px] md:text-[26px]">
                {d.title} <span aria-hidden="true" className="text-rosewood opacity-0 transition-opacity group-hover:opacity-100">↓</span>
              </p>
              <p className="text-[15px] text-obsidian/65">{d.text}</p>
            </a>
          ))}
        </div>
      </Section>

      {/* 01 SELF */}
      <Section id="self" className="scroll-mt-20 bg-[linear-gradient(180deg,#161D29_0%,#323847_100%)] text-ivory">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div data-m="focus" className="relative aspect-[4/5] max-h-[620px] overflow-hidden rounded">
            <EditorialImage
              src="/images/editorial-webp/diagnostic-hero-editorial.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow tone="rose">The first dimension · How you lead</Eyebrow>
            <Heading size="xl" className="mb-4">Elevate Your Self</Heading>
            <p className="mb-7 font-heading text-[20px] italic text-blush md:text-[24px]">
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

        <div className="mt-16 grid grid-cols-1 gap-8 border-y border-warm-stone/25 py-10 lg:mt-[88px] lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-12">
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
        <p className="mx-auto mt-16 max-w-[860px] text-center font-heading text-[22px] italic leading-[1.45] md:mt-[72px] md:text-[26px]">
          Elevate Your Self develops the leader, not so she can carry everything more effectively, but so she can lead a
          business that carries more on its own.
        </p>
        <p className="mx-auto mt-6 max-w-[760px] text-center font-heading text-[19px] italic leading-[1.45] text-muted-rose md:text-[21px]">
          You stop bracing for every decision, and lead from steadiness instead of pressure.
        </p>
      </Section>

      {/* 02 STRUCTURE */}
      <Section id="structure" className="scroll-mt-20 bg-sand">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="order-2 lg:order-1">
            <Eyebrow>The second dimension · How the business is designed</Eyebrow>
            <Heading size="xl" className="mb-4">Streamline Your Structure</Heading>
            <p className="mb-7 font-heading text-[20px] italic text-rosewood md:text-[24px]">
              Design a business that supports the future you want.
            </p>
            <p className={`${body} text-obsidian/70`}>
              Without deliberate design, a business can grow and still become harder to lead, and harder to live with.
              Streamline Your Structure works on three connected elements.
            </p>
          </div>
          <div data-m="build" className="relative order-1 aspect-[3/2] overflow-hidden rounded lg:order-2">
            <EditorialImage
              src="/images/editorial-webp/structure-lever-editorial.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-24">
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
          <div className="rounded-md bg-ivory p-7 md:p-10">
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
          </div>
        </div>
        <p className="mx-auto mt-16 max-w-[860px] text-center font-heading text-[22px] italic leading-[1.45] text-rosewood md:mt-[72px] md:text-[26px]">
          Streamline Your Structure turns your intent into a business that is deliberately designed, commercially focused
          and easier to understand and lead.
        </p>
        <p className="mx-auto mt-6 max-w-[760px] text-center font-heading text-[19px] italic leading-[1.45] text-obsidian/70 md:text-[21px]">
          You know what to say yes to, what to say no to, and why.
        </p>
      </Section>

      {/* 03 LEVERAGE */}
      <Section id="leverage" className="scroll-mt-20 bg-[linear-gradient(180deg,#3E5F52_0%,#2C4339_100%)] text-ivory">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div data-m="sweep" className="relative aspect-[3/2] overflow-hidden rounded">
            <EditorialImage
              src="/images/editorial-webp/leverage-lever-editorial.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow tone="gold">The third dimension · How the business runs</Eyebrow>
            <Heading size="xl" className="mb-4">Unlock Your Leverage</Heading>
            <p className="mb-7 font-heading text-[20px] italic text-gold md:text-[24px]">
              Build a business that can operate, own and improve without you.
            </p>
            <p className={`${body} mb-4 text-sand`}>
              Hiring more people doesn&apos;t, on its own, mean less lands on you. Sometimes it means more. More people can
              get more done, but they don&apos;t automatically make the business less reliant on you.
            </p>
            <p className={`${body} text-sand`}>
              People need reliable ways of working. They need clear responsibilities, proper training and agreed standards.
              They need the skill to make sound decisions, and the authority to act without checking with you first. And the
              business needs a way to learn from experience without sending every issue and improvement back to the
              founder.
            </p>
          </div>
        </div>
        <Eyebrow tone="gold" className="mb-6 mt-16 tracking-[0.14em] lg:mt-[88px]">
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
        <p className="mx-auto mt-16 max-w-[760px] text-center font-heading text-[19px] italic leading-[1.45] text-gold md:mt-[72px] md:text-[21px]">
          You take the week away and come back to a business that kept moving.
        </p>
      </Section>

      {/* HOW THEY BUILD */}
      <Section className="bg-obsidian text-ivory" containerClassName="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow tone="bronze">How they build on each other</Eyebrow>
          <Heading className="mb-7">The aim isn&apos;t to make the founder better at carrying everything.</Heading>
          <p className={`${body} mb-[18px] text-warm-stone`}>
            How you lead shapes how the business is designed. That design builds capability into your team, and each keeps
            growing with the others. The changes that suit a business depend on its starting point, its people, how it
            operates and what you want from it.
          </p>
          <p className="font-heading text-[20px] italic leading-[1.45] md:text-[22px]">
            It&apos;s to help create a business that no longer requires her to.
          </p>
        </div>
        <ol className="flex flex-col items-stretch gap-2.5 text-center" aria-label="How the three dimensions build on each other">
          {["How you lead", "How the business is designed", "How the business runs"].map((step) => (
            <li key={step} className="flex flex-col gap-2.5">
              <span className="rounded border border-warm-stone/30 p-5 font-heading text-[20px] md:p-[22px] md:text-[22px]">{step}</span>
              <span aria-hidden="true" className="text-[20px] text-bronze">↓</span>
            </li>
          ))}
          <li className="rounded bg-ivory p-6 font-heading text-[21px] italic text-obsidian md:text-[24px]">
            A business that carries more without you
          </li>
        </ol>
      </Section>

      {/* CTA */}
      <Section className="text-center" containerClassName="max-w-[820px]">
        <Eyebrow className="md:mb-6">One question worth asking</Eyebrow>
        <p className="mb-8 font-heading text-[28px] italic leading-[1.3] text-rosewood md:text-[40px]">
          Which responsibilities, decisions or standards still heavily depend on me, and which genuinely need to?
        </p>
        <p className="mb-10 text-[17px] leading-[1.8] text-obsidian/70">
          The Diagnostic helps you answer it in no more than 10 minutes.
        </p>
        <Button href={CTA_LINKS.diagnostic} className="md:px-[34px] md:py-[19px]">
          Take the 10-minute Diagnostic →
        </Button>
      </Section>
    </>
  );
}
