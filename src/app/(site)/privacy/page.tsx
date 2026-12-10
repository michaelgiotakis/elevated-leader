import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageTitle } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Elevated Leader collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
  // Placeholder until the final policy is approved.
  robots: { index: false, follow: true },
};

/*
 * PLACEHOLDER: replace with the approved Privacy Policy before launch.
 * The Diagnostic collects names, email addresses and answers, so the final policy
 * should be written or reviewed by the founders' legal adviser.
 */
export default function PrivacyPage() {
  return (
    <Section className="pt-20 md:pt-28 lg:pt-[150px]" containerClassName="max-w-[860px]">
      <Eyebrow>Privacy Policy</Eyebrow>
      <PageTitle className="mb-10">Your privacy matters to us.</PageTitle>
      <div className="rounded-md border-l-2 border-rosewood bg-sand p-7 md:p-9">
        <p className="mb-3 font-heading text-[22px]">Our full Privacy Policy is being finalised.</p>
        <p className="text-[16px] leading-[1.8] text-obsidian/70">
          Answers to the Diagnostic are stored securely and are not sold or shared with third parties for marketing. If you
          have a question about your information in the meantime, please contact us and we&apos;ll respond personally.
        </p>
      </div>
    </Section>
  );
}
