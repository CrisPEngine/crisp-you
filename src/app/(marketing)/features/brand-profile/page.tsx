import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { BrandProofComparison } from "@/components/crisp/BrandProofComparison";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Brand Brain: Your Business Context | CRISP",
  description: "Brand Brain holds what you sell, who you serve, how you sound and what you won’t say, so every CRISP recommendation and draft starts from the facts.",
  path: "/features/brand-profile",
});

const holds = [
  ["What you sell, and what you don’t", "“Kitchen renovation” is a service. “Lofts” is a distraction.", "“We do all kinds of home improvement”"],
  ["Who it’s for", "“Homeowners planning their first big project, worried about cost”", "“Homeowners aged 30 to 65”"],
  ["What you’re trying to achieve", "“More enquiries from people who are ready to plan”", "“Raise awareness”"],
  ["How you sound", "“Calm and practical. We explain the order things happen in”", "“Professional yet friendly”"],
  ["What you’ll never say", "“No prices before a survey. No timescales without a source”", "“Be careful with claims”"],
] as const;

const uses = [
  ["Choosing", "The Idea Engine uses your services and goal to judge whether an idea is worth pursuing."],
  ["Preparing", "Research and drafting use your customers, your voice and the facts you’ve confirmed."],
  ["Checking", "Editorial review compares a draft with your rules before anyone is asked to approve it."],
] as const;

const faq = [
  { question: "We don’t have brand guidelines. Is that a problem?", answer: "No. Most of what Brand Brain needs is already in your head: what you sell, who buys it, what they worry about and what you’d be embarrassed to see in print. We go through it with you." },
  { question: "Who can change it?", answer: "Your team confirms what’s true. We agree who looks after it when we set up your access, because one careful owner works better than ten occasional ones." },
  { question: "What happens to earlier work when something changes?", answer: "New work starts from the updated record. It doesn’t rewrite what you’ve already published. If a change makes an existing page wrong, that’s a good opportunity to improve it." },
  { question: "Is this the same as a custom prompt?", answer: "A prompt shapes one answer in one tool. Brand Brain is a shared record. Recommendations, plans, drafts and checks all use it, and so can an AI assistant you’ve authorised." },
] as const;

export default function BrandProfilePage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Product", path: "/product" }, { name: "Brand Brain", path: "/features/brand-profile" }])} />
      <PageHero
        status="Available"
        aside={<ProductShot id="brand" eager />}
        heading="Teach CRISP your business once."
        body="Brand Brain is the part of CRISP that knows you. It holds the facts, goals and limits that make marketing yours, and everything else in the platform reads from it. So can the AI assistants you connect."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Product", href: "/product" }, { label: "Brand Brain" }]}
        primaryCta={{ label: cta.primary, href: site.requestAccessHref, event: "cce_feature_cta_click" }}
        secondaryCta={{ label: "Compare two drafts", href: "#proof" }}
      />
      <Section tone="alpine">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Specific is what makes it useful.</h2>
          <p className="crisp-body text-[var(--color-muted)]">A vague record produces vague work. These are the five things Brand Brain needs, with an answer that helps and one that doesn’t.</p>
        </div>
        <div className="crisp-versus mt-8" role="table" aria-label="What Brand Brain holds">
          <div role="row"><span role="columnheader">It asks</span><span role="columnheader">Too vague to help</span><span role="columnheader">Something it can use</span></div>
          {holds.map(([ask, good, weak]) => <div role="row" key={ask}><span role="rowheader">{ask}</span><span role="cell" className="text-[var(--color-muted)]"><b aria-hidden="true">Too vague to help</b>{weak}</span><span role="cell"><b aria-hidden="true">Something it can use</b>{good}</span></div>)}
        </div>
      </Section>
      <BrandProofComparison analyticsPage="/features/brand-profile" />
      <Section tone="mineral">
        <h2 className="crisp-h2 max-w-[20ch]">Written down once, used three times over.</h2>
        <dl className="crisp-facts mt-9">{uses.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </Section>
      <Section tone="alpine">
        <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16"><h2 className="crisp-h2">Setting it up.</h2><FaqAccordion items={faq} /></div>
        <nav aria-label="Related pages" className="mt-8 flex flex-wrap gap-x-10"><Link href="/product#idea-engine" className="crisp-arrow-link">Next: the Idea Engine</Link><Link href="/features/content-queue" className="crisp-arrow-link">Editorial review</Link></nav>
      </Section>
      <FinalCtaBand heading="What should CRISP know about you?" body="Tell us what you sell and one thing you’d never say about it. That’s a good beginning." />
    </>
  );
}
