import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Eyebrow, Kicker } from "@/components/ui/Eyebrow";
import { Heading, PageTitle } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { CaseStats } from "@/components/sections/CaseStats";
import { CTA_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Experience",
  description:
    "Forged from experience. Delivered with conviction. The two bodies of work behind TEL, and the results we've seen first-hand.",
  alternates: { canonical: "/our-experience" },
};

const body = "text-[16px] leading-[1.8] text-obsidian/70 md:text-[17px]";
const inlineLink = "border-b border-muted-rose text-rosewood transition-colors hover:text-obsidian";

const testimonials = [
  ["The process helped surface limiting beliefs I didn't even know I had. I've let go of perfectionism and multi-tasking, which were holding me back.", "Kellie"],
  ["I know that I hold the power to change my whole world, and I can work towards it every day in each decision I make, no matter how small.", "Emily"],
  ["I let so much baggage go, and I didn't even realise how much it had been affecting me.", "Leesa"],
  ["I'm so much calmer and at peace with my past. I'm so excited to be setting goals that I know I am going to achieve.", "Emma"],
  ["Clarity, self love and peace were the main changes I achieved.", "Luana"],
  ["I have found myself, and I believe in myself no matter what others think.", "Preethi"],
];

const beliefs = [
  ["By the time I explain it, I could have done it myself.", "turns delegation into rework."],
  ["I'm not micromanaging, I'm quality assuring.", "keeps you inside every outcome."],
  ["I'll pay myself after everyone else.", "keeps profit last in line, however hard you work."],
  ["If I slow down, everything will fall apart.", "makes stepping back feel unsafe."],
  ["Who would I be if the business didn't need me?", "keeps you the bottleneck."],
  ["If I'm not busy, I'm not contributing.", "ties your worth to your workload."],
];

const whyMenCards = [
  ["What the case studies show", "They're here to show the depth of our experience and the results our methodology is capable of. The principles that changed these businesses don't change with gender. How we apply those principles does."],
  ["What we've done to prepare", "We've invested deeply in study and accreditation in female psychology, building on our first business, where we worked with women on self-worth, purpose and confidence."],
  ["Why we're here now", "Female founders are building some of the most remarkable businesses in Australia, with less support and more pressure than the men we coached. That gap is real, and we can't unsee it."],
];

const case1Changes = [
  ["How he led", "He clarified outcomes and entrusted his team to hit them; no more jumping in when he wasn't needed. He stopped providing answers to every question and started asking better questions himself. He praised his team where it was warranted and raised them up by highlighting their strengths."],
  ["How he redesigned", "He refocused his vision, identified the needle-moving projects, turned away the wrong type of work and removed unnecessary costs. He began focusing his efforts on improving what he came to realise were the leading indicators of his business's success and set everything else aside."],
  ["How the business ran", "He introduced ownership briefs so everyone became clear on how to win. He added regular team meeting rhythms and one-to-one reviews, a hiring framework, scoreboards and standard operating procedures (SOPs)."],
];

const case1Rows = [
  ["Working week", "70–90 hours", "20–30 hours"],
  ["Annual turnover", "$600,000–$700,000", "$2.5 million"],
  ["Net profit", "Little to none", "Just over $500,000"],
];

const threeBusinesses = [
  ["Selling", "95% → 50%", "The founder's share of sales for a core offering. A repeatable sales process and a second channel moved half the selling to the team within 12 months, freeing the founder for higher-value priorities."],
  ["Managing", "8 → 35 people", "In under two years, after the team's structure, recruitment and training were rebuilt. Once it was led day to day, the owner stepped back from managing it and moved overseas for an extended period."],
  ["Delivering", "100% → under 10%", "Of clients served by the founder, while turnover grew from close to $1M to over $4M in four years. A successor took over client acquisition, and a delivery team of five each took responsibility for their own clients."],
];

export default function ExperiencePage() {
  return (
    <>
      {/* HERO */}
      <Section className="pb-10 pt-20 md:pb-12 md:pt-28 lg:pb-16 lg:pt-[150px]" containerClassName="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <Eyebrow className="md:mb-[26px]">The experience behind the methodology</Eyebrow>
          <PageTitle>Forged from experience. Delivered with conviction.</PageTitle>
        </div>
        <p className="text-[17px] leading-[1.8] text-obsidian/70 md:text-[18px]">
          TEL&apos;s two founders have worked side by side for close to a decade. Together they bring two bodies of work:
          one on how women lead, and one on how businesses are built to run.
        </p>
      </Section>

      {/* THE JOURNEY: the road travelled, leading into the two bodies of work. Phones crop some plain stone from the sides so the map shows larger. */}
      <Container className="pb-14 lg:pb-[100px]">
        <div className="relative aspect-[16/9] overflow-hidden rounded bg-warm-stone/40 md:aspect-[21/9]">
          <EditorialImage
            src="/images/editorial-webp/experience-journey-map.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="object-cover"
          />
        </div>
      </Container>

      {/* TWO BODIES OF WORK */}
      <Section className="pt-0 md:pt-0 lg:pb-[120px] lg:pt-0">
        <div className="grid grid-cols-1 border-y border-warm-stone lg:grid-cols-2">
          <div className="py-10 lg:py-12 lg:pr-12">
            <Kicker className="mb-3">Our first business</Kicker>
            <h2 className="mb-5 font-heading text-[30px] font-normal leading-[1.2] md:text-[34px]">How women lead</h2>
            <p className="text-[16px] leading-[1.8] text-obsidian/70">
              We worked with women who knew there was more to life than the one they&apos;d created but were held back by
              subconscious patterns they couldn&apos;t see. We supported them to elevate their self-worth, sense of purpose and
              confidence, using tools and techniques from an array of approaches, with a strong focus on memory
              reconsolidation, a process that helps the brain update old beliefs. In the words of many women, the results
              were life-changing. But the business wasn&apos;t structured around our lives and we carried too much of it.
              That&apos;s when we turned to how businesses should be run.
            </p>
          </div>
          <div className="border-t border-warm-stone py-10 lg:border-l lg:border-t-0 lg:py-12 lg:pl-12">
            <Kicker className="mb-3">The last eight years</Kicker>
            <h2 className="mb-5 font-heading text-[30px] font-normal leading-[1.2] md:text-[34px]">How businesses run</h2>
            <p className="mb-7 text-[16px] leading-[1.8] text-obsidian/70">
              We&apos;ve led commercial and organisational development across three established businesses, two of which
              provided business coaching services. Through these experiences we&apos;ve had the privilege of directly
              coaching business owners 1:1 across a multitude of different industries, with turnover ranging from $500,000
              a year to over $50 million. The vast majority of businesses were male-led, which is once again why we feel so
              passionately about evening the odds.
            </p>
            <dl className="grid grid-cols-2 gap-4">
              {[
                ["3", "established businesses we helped lead"],
                ["$500k–$50M+", "annual turnover of the owners we've coached 1:1"],
              ].map(([figure, label]) => (
                <div key={figure} className="flex flex-col-reverse rounded-md bg-sand p-5 md:p-[22px]">
                  <dt className="text-[13px] leading-[1.6] text-obsidian/70">{label}</dt>
                  <dd className="mb-1.5 font-heading text-[24px] text-rosewood md:text-[30px]">{figure}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="mt-12 font-heading text-[22px] italic leading-[1.4] text-rosewood md:text-[26px]">
          TEL combines the two: how you lead, and how your business is built to carry more.
        </p>
      </Section>

      {/* TRANSPARENCY */}
      <Section className="bg-sand lg:py-[110px]" containerClassName="grid grid-cols-1 items-start gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-[72px]">
        <div>
          <Eyebrow>To be transparent</Eyebrow>
          <Heading size="md" className="mb-6">TEL&apos;s two founders are both men.</Heading>
          <p className={body}>
            What drew us to support women, beyond what we&apos;ve shared here, comes from meaningful life experiences that
            we&apos;re always more than happy to share.
          </p>
          <div className="mt-10 border-l-2 border-rosewood pl-6 md:pl-7">
            <p className="mb-5 text-[16px] leading-[1.8] text-obsidian/80 md:text-[17px]">
              We&apos;ve watched the most important women in our lives fight harder than the men around them just to be taken
              seriously. We&apos;ve seen them build something remarkable, then carry all of it on their own shoulders,
              because no one built the structure to carry it with them. We&apos;ve seen what it cost them, and what it cost
              the people who love them.
            </p>
            <p className="mb-5 text-[16px] leading-[1.8] text-obsidian/80 md:text-[17px]">
              The odds shouldn&apos;t be stacked against the women who carry the most. We couldn&apos;t keep watching from the
              sidelines.
            </p>
            <p className="font-heading text-[22px] italic leading-[1.4] text-rosewood md:text-[26px]">
              So we chose to stand beside them.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-7">
          <div className="border-t border-rule pt-[22px]">
            <h3 className="mb-2 font-heading text-[21px] font-normal md:text-[22px]">TEL hasn&apos;t launched yet. It launches in late 2027.</h3>
            <p className="text-[15px] leading-[1.75] text-obsidian/70">
              What you&apos;ll read here comes from our experience to date. We witnessed every case on this page first-hand
              and contributed to each one directly: two business owners we coached and three businesses we helped lead.
            </p>
            <p className="mt-3.5 text-[15px] leading-[1.75] text-obsidian/70">
              Ahead of launch, each founder is working 1:1 with up to three owners, starting with the complimentary
              Diagnostic and a results call.
            </p>
            <p className="mt-3.5 text-[15px] leading-[1.75] text-obsidian/80">
              To explore the opportunity to work with us right now, click{" "}
              <Link href="/working-with-tel" className={`${inlineLink} font-semibold`}>
                here
              </Link>
              .
            </p>
          </div>
          <div className="border-t border-rule pt-[22px]">
            <h3 className="mb-2 font-heading text-[21px] font-normal md:text-[22px]">Full names stay private for now.</h3>
            <p className="text-[15px] leading-[1.75] text-obsidian/70">
              To protect the people involved, we and every business described remain anonymous. You&apos;ll learn our names
              on your introductory phone call (see{" "}
              <Link href="/working-with-tel#what-happens-next" className={inlineLink}>
                What happens next
              </Link>
              ).
            </p>
          </div>
          <div className="border-t border-rule pt-[22px]">
            <h3 className="mb-2 font-heading text-[21px] font-normal md:text-[22px]">The figures are on file.</h3>
            <p className="text-[15px] leading-[1.75] text-obsidian/70">
              Businesses are anonymous. The figures are held in an evidence file you can ask to review under
              confidentiality.
            </p>
          </div>
        </div>
      </Section>

      {/* HOW WOMEN LEAD */}
      <Section>
        <div className="mb-12 lg:mb-16">
          <Eyebrow>How women lead</Eyebrow>
          <Heading>The fruits of elevating your self.</Heading>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(([quote, name]) => (
            <figure key={name} className="flex flex-col justify-between rounded-md bg-sand p-8 md:p-10">
              <blockquote className="mb-[18px] font-heading text-[20px] italic leading-[1.5] md:text-[22px]">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <figcaption className="text-[12px] font-semibold uppercase tracking-[0.16em] text-rosewood">— {name}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:mt-[120px] lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <Eyebrow>Why this matters as a business leader</Eyebrow>
            <p className={`${body} mb-6`}>
              The way a business runs traces back to the way the owner thinks and decides. These are the beliefs we come
              across most often in owners:
            </p>
            <p className="font-heading text-[20px] italic leading-[1.45] text-rosewood md:text-[22px]">
              When those beliefs change, the structures that let a team own its results can finally hold.
            </p>
          </div>
          <ul className="border-t border-warm-stone">
            {beliefs.map(([belief, effect]) => (
              <li key={belief} className="border-b border-warm-stone py-[18px]">
                <p className="mb-1 font-heading text-[19px] md:text-[20px]">&ldquo;{belief}&rdquo;</p>
                <p className="text-[14px] text-obsidian/60">{effect}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-12 max-w-[860px] text-[16px] leading-[1.8] text-obsidian/70">
          The owner in the next case study is an example: the belief he named, &ldquo;I was convinced I was the only one who
          could do the work well,&rdquo; sat underneath his 70–90 hour weeks.
        </p>
      </Section>

      {/* WHY MEN */}
      <Section className="bg-sand">
        <Eyebrow className="md:mb-[26px]">Before you read our case studies</Eyebrow>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div>
            <Heading size="xl" className="mb-8 lg:leading-[1.15]">Why are our case studies about men?</Heading>
            <p className="font-heading text-[22px] italic leading-[1.4] text-rosewood md:text-[26px]">
              Because that&apos;s where we came from. For the last four to five years, we&apos;ve worked exclusively with
              men in business.
            </p>
          </div>
          <div>
            <p className={`${body} mb-[22px]`}>
              That was a choice. Behind the businesses we coached, we saw men struggling with their mental health, often
              without the support or understanding to talk about it. We saw the toll it took on relationships, families and
              marriages, and we saw too many of those marriages end. We wanted to help, and we did.
            </p>
            <p className={`${body} mb-[22px]`}>
              Then the same message kept coming back to us. Owner after owner told us their partners, sisters and friends
              were carrying the same weight, often more of it, with even less support. There needed to be something like
              this for women.
            </p>
            <p className="text-[16px] font-medium leading-[1.8] md:text-[17px]">
              We didn&apos;t need convincing. We&apos;d been watching the women closest to us go through exactly the same
              thing.
            </p>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[88px]">
          {whyMenCards.map(([label, text]) => (
            <div key={label} className="rounded-md bg-ivory p-8 md:p-9">
              <Kicker className="mb-3.5">{label}</Kicker>
              <p className="text-[15px] leading-[1.75] text-obsidian/70">{text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-16 max-w-[900px] text-center font-heading text-[24px] leading-[1.35] md:mt-[88px] md:text-[32px]">
          TEL is the work we&apos;ve been building towards: filling a gap that sits close to our hearts.
        </p>
      </Section>

      {/* CASE STUDY 1 */}
      <Section className="bg-[linear-gradient(180deg,#232937_0%,#161D29_100%)] text-ivory">
        <Eyebrow tone="bronze" className="mb-10 md:mb-12">How businesses run</Eyebrow>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading className="mb-8 italic lg:leading-[1.2]">&ldquo;I&apos;d reached the point where I was self-destructing.&rdquo;</Heading>
            <p className="mb-5 text-[16px] leading-[1.8] text-warm-stone md:text-[17px]">
              That&apos;s how one owner we coached described his life when we began working together. He was working 70–90
              hours a week, sometimes more, for a business generating little to no profit. After long days on the job he
              came home to hours of office work, and even weekends went on catching up. &ldquo;There was no time at
              all,&rdquo; he said. Exhaustion and stress were affecting his wellbeing and his family, and working
              differently seemed almost unimaginable.
            </p>
            <p className="text-[16px] leading-[1.8] md:text-[17px]">
              You may not work these hours. What matters is what changed, and what followed...
            </p>
          </div>
          <div>
            <p className="mb-5 font-heading text-[22px] leading-[1.3] md:text-[26px]">
              Two years later: 20–30 hours a week and just over $500,000 net profit.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-warm-stone/50 text-[12px] tracking-[0.14em] text-warm-stone">
                    <th scope="col" className="py-3 pr-4 font-semibold">MEASURE</th>
                    <th scope="col" className="px-4 py-3 font-semibold">BEFORE</th>
                    <th scope="col" className="py-3 pl-4 font-semibold">TWO YEARS LATER</th>
                  </tr>
                </thead>
                <tbody>
                  {case1Rows.map(([m, before, after]) => (
                    <tr key={m} className="border-b border-warm-stone/20">
                      <th scope="row" className="py-4 pr-4 text-left font-semibold">{m}</th>
                      <td className="px-4 py-4 text-warm-stone">{before}</td>
                      <td className="py-4 pl-4 font-heading text-[22px] text-bronze md:text-[26px]">{after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <Eyebrow tone="bronze" className="mb-6 mt-16 tracking-[0.14em] lg:mt-[88px]">
          What changed over the following two years
        </Eyebrow>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {case1Changes.map(([title, text]) => (
            <div key={title} className="rounded-md bg-ivory/[0.06] p-8 md:p-9">
              <h3 className="mb-3.5 font-heading text-[24px] font-normal md:text-[26px]">{title}</h3>
              <p className="text-[15px] leading-[1.75] text-warm-stone">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <Kicker tone="rose" className="mb-3">The belief that held him back longest</Kicker>
            <p className="font-heading text-[22px] italic leading-[1.4] md:text-[26px]">
              &ldquo;I was convinced I was the only one who could do the work well.&rdquo;
            </p>
          </div>
          <div>
            <p className="mb-[18px] text-[16px] leading-[1.8] text-warm-stone">
              In his words, the biggest shift wasn&apos;t the business itself, &ldquo;the change was within me&rdquo;. How
              he led shifted first and the systems he built around him made it stick. He freed up 50–60 hours a week and paid
              down $200,000 of debt.
            </p>
            <p className="text-[16px] leading-[1.8] text-warm-stone">
              With the time he gained, he put more into his health and his family. He now does the school drop-offs, trains
              regularly and is present at home, and people who hadn&apos;t seen him in years noticed the change. He says he
              can now &ldquo;leave work at work, switch off and go home.&rdquo;
            </p>
          </div>
        </div>
        <p className="mx-auto mt-16 max-w-[860px] text-center font-heading text-[26px] leading-[1.35] md:mt-[88px] md:text-[32px]">
          Freedom isn&apos;t simply about doing less. It&apos;s about having greater choice over what you do.
        </p>
        <p className="mt-6 text-center text-[12px] text-warm-stone/60">
          One owner, one business, two years. These results show what we&apos;ve seen, not what any business should expect.
        </p>
      </Section>

      {/* CASE STUDY 2 */}
      <Section className="bg-sand">
        <Eyebrow className="mb-10 md:mb-12">From working harder to building a more capable business</Eyebrow>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading size="md" className="mb-8 italic lg:leading-[1.25]">
              &ldquo;I knew how to work hard, but I knew I didn&apos;t have the business skills to grow it.&rdquo;
            </Heading>
            <p className={`${body} mb-5`}>
              For three and a half years, one owner we coached couldn&apos;t keep his team. He hired, people left, and he
              hired again. However many people he recruited, he still carried most of the load himself: recruitment,
              performance management and keeping everything moving.
            </p>
            <p className={`${body} mb-5`}>
              Some days began at 3am and didn&apos;t finish until 9pm, seven days a week. The business was growing, but it
              depended on him being there. &ldquo;I couldn&apos;t leave the business,&rdquo; he said. &ldquo;Even when I had
              an appointment, I&apos;d be late. I was stuck to it.&rdquo;
            </p>
            <p className="text-[16px] leading-[1.8] md:text-[17px]">
              Within eight months, he had changed not just how much he worked, but how the business operated.
            </p>
          </div>
          <div>
            <CaseStats
              theme="light"
              className="mb-9"
              stats={[
                { label: "Working week", before: "70–80 hrs", after: "30–35 hrs" },
                { label: "Team departures", before: "Ongoing, 3½ yrs", after: "None in 2 yrs" },
                { label: "Monthly revenue", before: "Baseline", after: "Up 50%", strike: false },
              ]}
            />
            <div className="flex flex-col gap-[18px] text-[15px] leading-[1.75] text-obsidian/70">
              <p>
                He changed how he recruited and led people, making clear who was responsible for what, what good
                performance looked like and how each person could succeed.
              </p>
              <p>Better training gave the team the skills to perform consistently, and clearer expectations built commitment and ownership.</p>
              <p>
                Weekly and monthly team meetings with defined agendas created a consistent operating rhythm and gave people a
                platform to raise challenges and help improve how the business operated.
              </p>
              <p>
                After three and a half years of struggling to keep people, the business had no team departures over the
                following two years. His working week fell from 70–80 hours to 30–35. He stopped working weekends straight
                away, and found the confidence to step away when life needed him.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-rule pt-12 lg:mt-[88px] lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="space-y-[18px] font-heading text-[22px] italic leading-[1.4] text-rosewood md:text-[26px]">
            <p>&ldquo;My team is happier now than they were a year ago.&rdquo;</p>
            <p>&ldquo;I&apos;m not constantly stressed any more.&rdquo;</p>
          </div>
          <div>
            <p className="mb-[18px] text-[16px] leading-[1.8] text-obsidian/70">
              Now he chooses where he&apos;s needed, without feeling he has to be constantly available.
            </p>
            <p className="mb-[18px] text-[16px] leading-[1.8] text-obsidian/70">
              It wasn&apos;t simply about working fewer hours or earning more. It was about a team that understood what
              success looked like, could deliver it and helped improve the business, rather than relying on its owner to
              carry everything.
            </p>
            <p className="text-[12px] text-obsidian/55">
              One owner, one business, eight months. These results show what we&apos;ve seen, not what any business should
              expect.
            </p>
          </div>
        </div>
      </Section>

      {/* THREE BUSINESSES */}
      <Section className="bg-obsidian text-ivory">
        <Eyebrow tone="bronze">In three businesses we helped lead</Eyebrow>
        <Heading className="mb-12 lg:mb-14">Growth that didn&apos;t depend on one person.</Heading>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {threeBusinesses.map(([label, figure, text]) => (
            <div key={label} className="rounded-md border border-warm-stone/20 px-8 py-9 md:px-9 md:py-10">
              <Kicker tone="stone" className="mb-3.5">{label}</Kicker>
              <p className="mb-3.5 font-heading text-[34px] leading-tight text-bronze lg:text-[40px] xl:text-[46px]">{figure}</p>
              <p className="text-[14px] leading-[1.7] text-warm-stone">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-warm-stone/60">
          The selling story is told on{" "}
          <Link href="/method#structure" className="text-bronze hover:text-warm-stone">
            The Method
          </Link>
          . The other two follow.
        </p>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-warm-stone/20 pt-14 lg:mt-[100px] lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <Kicker tone="bronze" className="mb-3.5">Managing</Kicker>
            <h3 className="mb-6 font-heading text-[28px] font-normal leading-[1.2] md:text-[34px]">A team of 35 and greater freedom</h3>
            <dl className="flex flex-wrap gap-10">
              {[
                ["3,000+", "new clients in one year"],
                ["$10M+", "in direct revenue"],
              ].map(([figure, label]) => (
                <div key={figure} className="flex flex-col-reverse">
                  <dt className="text-[13px] text-warm-stone">{label}</dt>
                  <dd className="mb-1 font-heading text-[32px] text-bronze md:text-[36px]">{figure}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="mb-[18px] text-[16px] leading-[1.8] text-warm-stone">
              In another established business, we took over leadership of eight people who lacked the structure, training
              and resources to operate as a team. We redesigned how the team was structured, developed recruitment and
              training, and grew the team from eight to 35 people in under two years. In one of those years, the team won
              more than 3,000 new clients, generating over $10 million in direct revenue.
            </p>
            <p className="mb-6 text-[16px] leading-[1.8] text-warm-stone">
              With the team led day to day, the owner stepped back from managing it directly and turned his attention to
              fulfilment and service delivery. Over those two years, the company&apos;s headcount grew tenfold. Freed from
              managing people, the owner moved overseas for an extended period.
            </p>
            <p className="font-heading text-[20px] italic leading-[1.45] md:text-[22px]">
              Growth came with a team that could carry it, not simply more for its owner to manage.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-warm-stone/20 pt-14 lg:mt-[88px] lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <Kicker tone="bronze" className="mb-3.5">Delivering</Kicker>
            <h3 className="mb-7 font-heading text-[28px] font-normal leading-[1.2] md:text-[34px]">
              Commercial growth isn&apos;t the same as organisational capability
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-warm-stone/50 text-[12px] tracking-[0.14em] text-warm-stone">
                    <th scope="col" className="py-3 pr-4 font-semibold">MEASURE</th>
                    <th scope="col" className="px-4 py-3 font-semibold">BEFORE</th>
                    <th scope="col" className="py-3 pl-4 font-semibold">FOUR YEARS LATER</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Annual turnover", "Close to $1 million", "Over $4 million"],
                    ["Clients served by the founder", "All", "Under 10%"],
                  ].map(([m, before, after]) => (
                    <tr key={m} className="border-b border-warm-stone/20">
                      <th scope="row" className="py-4 pr-4 text-left font-semibold">{m}</th>
                      <td className="px-4 py-4 text-warm-stone">{before}</td>
                      <td className="py-4 pl-4 font-heading text-[20px] text-bronze md:text-[22px]">{after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <p className="mb-[18px] text-[16px] leading-[1.8] text-warm-stone">
              In a third business, growth was constrained by its founder&apos;s delivery capacity. Demand was growing, yet the
              founder remained solely responsible for delivering the service to every client. The commercial opportunity
              existed. The organisational capability required to realise it did not.
            </p>
            <p className="mb-[18px] text-[16px] leading-[1.8] text-warm-stone">
              We began by developing a successor to lead client acquisition, which let us move into general management and
              build the delivery function. The delivery team grew to five, each member taking responsibility for their own
              group of clients, and responsibility for designing and presenting the service progressively moved beyond the
              founder.
            </p>
            <p className="mb-6 text-[16px] leading-[1.8] text-warm-stone">
              The founder kept some involvement in delivery while gaining capacity to focus on marketing, brand development
              and the future of his business.
            </p>
            <p className="font-heading text-[20px] italic leading-[1.45] md:text-[22px]">
              Growth came with greater organisational capability, not simply greater responsibility for the founder.
            </p>
          </div>
        </div>
        <p className="mt-16 text-[12px] text-warm-stone/60">
          Businesses are anonymous. The figures are held in an evidence file you can ask to review under confidentiality.
        </p>
      </Section>

      {/* CTA */}
      <Section className="text-center" containerClassName="max-w-[820px]">
        <p className="mb-6 font-heading text-[28px] italic leading-[1.3] text-rosewood md:text-[40px]">
          Wondering what this could look like in your business?
        </p>
        <p className="mb-10 text-[17px] leading-[1.8] text-obsidian/70">
          See where your business still depends on you most. Complimentary. No preparation required.
        </p>
        <Button href={CTA_LINKS.diagnostic} className="md:px-[34px] md:py-[19px]">
          Take the 10-minute Diagnostic →
        </Button>
      </Section>
    </>
  );
}
