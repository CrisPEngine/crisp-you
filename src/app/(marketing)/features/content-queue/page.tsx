import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import { ShotExplorer } from "@/components/crisp/product/ShotExplorer";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Editorial Review and Human Approval | CRISP",
  description: "How editorial review works in CRISP: checks before a person reads, approval of one exact revision and controlled delivery to your CMS as a draft.",
  path: "/features/content-queue",
});

const life = [
  ["Drafted", "Prepared from research your team accepted, and saved as a numbered revision."],
  ["Checked", "Compared with your voice, your rules and the sources attached to each claim."],
  ["Read by a person", "The reviewer sees the draft, the results and anything that was taken out."],
  ["Approved or returned", "Approval covers that revision. A return carries a reason, so the next version answers it."],
  ["Delivered as a draft", "The approved revision goes to your CMS, if it’s connected. Your editor publishes."],
] as const;

const faq = [
  { question: "What if two people need to approve?", answer: "Tell us how approval works in your business when you request access. We’ll confirm what the pilot supports for your team before you start." },
  { question: "Can an approval be withdrawn?", answer: "Yes, before the work is delivered. After that, the draft is in your CMS and your editor controls it there." },
  { question: "What do the checks miss?", answer: "Anything that takes real knowledge of the subject or the customer. A check can see that a claim has a source. It can’t tell you the source is out of date, or that a client would object. That’s what the reviewer is for." },
  { question: "Do small corrections need approving again?", answer: "Yes. It’s a small nuisance that prevents a much larger one, because nobody has to wonder which version was agreed." },
] as const;

export default function ContentQueuePage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Product", path: "/product" }, { name: "Editorial review", path: "/features/content-queue" }])} />
      <PageHero
        status="Pilot"
        heading="Spend your review time on judgement."
        body="Most reviewing is detective work: which version is this, where did that number come from, who changed the ending? CRISP answers those before you open the draft."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Product", href: "/product" }, { label: "Editorial review" }]}
        primaryCta={{ label: cta.primary, href: site.requestAccessHref, event: "cce_feature_cta_click" }}
        secondaryCta={{ label: "See it in the demo", href: "/demo#execute" }}
      />
      <Section tone="snow">
        <h2 className="crisp-h2">What a reviewer sees.</h2>
        <ShotExplorer id="review" className="mt-8"><ProductShot id="review" eager /></ShotExplorer>
      </Section>
      <Section tone="mineral">
        <h2 className="crisp-h2">The life of a draft.</h2>
        <ol className="crisp-sequence crisp-sequence-dark mt-9">{life.map(([title, detail]) => <li key={title}><h3 className="font-display text-xl font-semibold leading-tight">{title}</h3><p className="mt-2 text-[var(--color-glacier)]">{detail}</p></li>)}</ol>
      </Section>
      <Section tone="alpine">
        <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16"><h2 className="crisp-h2">In practice.</h2><FaqAccordion items={faq} /></div>
        <nav aria-label="Related pages" className="mt-8 flex flex-wrap gap-x-10"><Link href="/integrations#handover" className="crisp-arrow-link">Next: how delivery works</Link><Link href="/trust" className="crisp-arrow-link">Trust and control</Link></nav>
      </Section>
      <FinalCtaBand heading="Tell us how approval works today." body="Who reads, who signs off and where it tends to get stuck. We’ll reply about whether the pilot can help." />
    </>
  );
}
