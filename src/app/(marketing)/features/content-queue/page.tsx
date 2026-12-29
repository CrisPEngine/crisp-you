import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section, SectionHeader } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Editorial Queue & Human Review | CRISP",
  description:
    "Manage drafts, exact-revision human approval and controlled CMS draft handoff in CRISP's structured editorial queue in the pilot.",
  path: "/features/content-queue",
});

const QUEUE_CONTROLS = [
  {
    title: "Visible editorial status",
    body: "Track every draft from initial brief through review and approved handoff without hunting through email threads or chat histories.",
  },
  {
    title: "Exact-revision approval",
    body: "Reviewers sign off on the exact text revision. If copy changes after approval, prior signoff is invalidated automatically until re-reviewed.",
  },
  {
    title: "Revocation & audit clarity",
    body: "Approvals can be revoked before handoff, keeping human accountability explicit at every step of the workflow.",
  },
  {
    title: "Draft-only CMS transfer",
    body: "Approved revisions move to connected destinations such as Payload CMS in the pilot as drafts only — never silent live publication.",
  },
] as const;

export default function ContentQueuePage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
          { name: "Content queue", path: "/features/content-queue" },
        ])}
      />

      <PageHero
        eyebrow="Editorial governance"
        status="Pilot"
        heading="An editorial queue built around human approval."
        body="Drafts are only useful when your team can review, refine and approve them with confidence. CRISP keeps work in a structured queue where exact-revision signoff gates every handoff."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Product", href: "/product" },
          { label: "Content queue" },
        ]}
        primaryCta={{
          label: cta.primary,
          href: site.requestAccessHref,
          event: "cce_feature_cta_click",
        }}
        secondaryCta={{ label: "Inspect integrations", href: "/integrations" }}
      />

      <Section tone="snow">
        <SectionHeader
          eyebrow="Review controls"
          heading="Human oversight built into the workflow — not bolted on."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {QUEUE_CONTROLS.map((item) => (
            <article
              key={item.title}
              className="rounded-[2px] border border-[#D9DED5] bg-[#F5F4ED] p-6"
            >
              <h3 className="crisp-h3 text-[#172522]">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#52655C]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-6 border-t border-[#D9DED5] pt-8 text-sm">
          <Link
            href="/integrations"
            className="font-display font-semibold text-[#172522] underline underline-offset-4"
          >
            Next: Existing-stack integrations &rarr;
          </Link>
          <Link
            href="/trust"
            className="font-display font-semibold text-[#52655C] underline underline-offset-4 hover:text-[#172522]"
          >
            Read trust &amp; governance &rarr;
          </Link>
        </div>
      </Section>

      <FinalCtaBand />
    </>
  );
}
