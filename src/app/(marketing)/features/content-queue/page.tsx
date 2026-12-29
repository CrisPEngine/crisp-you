import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section, SectionHeader } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { ProductShot } from "@/components/crisp/product/ProductShot";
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
    body: "Approved revisions move to connected destinations such as Payload CMS as drafts, in the pilot. Publishing stays with your editor.",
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
        status="Pilot"
        aside={<ProductShot id="review" eager />}
        heading="Review the work, not the paperwork."
        body="Checks are done before you open a draft. You see what passed, what changed and which exact revision you’re approving."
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
          heading="Built for a careful yes."
        />

        <div className="mt-8 grid gap-x-16 md:grid-cols-2">
          {QUEUE_CONTROLS.map((item) => (
            <article
              key={item.title}
              className="border-t border-[var(--color-mineral)] py-6"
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
            Next: Integrations
          </Link>
          <Link
            href="/trust"
            className="font-display font-semibold text-[#52655C] underline underline-offset-4 hover:text-[#172522]"
          >
            Read trust &amp; governance
          </Link>
        </div>
      </Section>

      <FinalCtaBand />
    </>
  );
}
