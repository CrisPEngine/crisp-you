import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema, organizationSchema, softwareApplicationSchema, websiteSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { CommercialHero } from "@/components/crisp/CommercialHomepage";
import { Ascent } from "@/components/crisp/ascent/Ascent";
import { CrispButton } from "@/components/crisp/Button";
import { BrandProofComparison } from "@/components/crisp/BrandProofComparison";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { StackArchitecture } from "@/components/crisp/StackArchitecture";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { getBlogPost } from "@/content/blog";

export const metadata = createMetadata({
  title: "CRISP | Intelligence. Orchestrated.",
  description: "CRISP understands your business, discovers marketing opportunities and turns them into researched, brand-aligned work. Your team stays in control.",
  path: "/",
});

const audiences = [
  ["Established small businesses", "You have real services and real enquiries, but nobody whose whole job is marketing.", "/use-cases/founders"],
  ["Lean marketing teams", "You know what good looks like. You need the next priority and a head start on the work.", "/use-cases/lean-teams"],
  ["Consultants and advisers", "Your expertise is the product, and careless wording costs you trust.", "/use-cases/consultants"],
  ["Agencies", "Each client keeps its own voice, facts and approvals.", "/use-cases/agencies"],
] as const;

const control = [
  ["A person approves the exact version", "Change a word after approval and it needs approving again."],
  ["Every recommendation shows its reasons", "You see the evidence and the confidence. Inferred demand is labelled as inferred."],
  ["Sending isn’t publishing", "Approved work reaches the CMS as a draft. Your editor decides when it goes live."],
] as const;

const featuredInsights = [
  "ai-content-with-brand-voice",
  "content-workflow-for-consultants",
  "how-to-stay-consistent-on-linkedin",
].flatMap((slug) => {
  const post = getBlogPost(slug);
  return post ? [post] : [];
});

const faq: readonly FaqItem[] = [
  { question: "How is CRISP different from a chat tool?", answer: "A chat tool waits for a prompt. CRISP starts from what your business sells and who it serves, recommends what to do next, and carries the work through research, drafting and approval." },
  { question: "Which CMS can I use?", answer: "Payload CMS is in the pilot and receives approved work as a draft. WordPress and Webflow are planned. You can still use everything up to approval if you run something else." },
  { question: "What happens after I request access?", answer: "The CRISP team replies by email. We ask about your business and one marketing goal, tell you whether the pilot fits, and agree scope and terms before you commit." },
];

export default function HomePage() {
  return (
    <>
      <PageViewTracker event="landing_view" props={{ page: "/" }} />
      <StructuredData data={[organizationSchema(), websiteSchema(), softwareApplicationSchema(), faqPageSchema(faq)]} />
      <CommercialHero />
      <BrandProofComparison />
      <Ascent />
      <StackArchitecture />
      <Section id="control" tone="alpine">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <h2 className="crisp-h2">Faster work, still your judgement.</h2>
          <Link href="/trust" className="crisp-arrow-link">Read about trust and control</Link>
        </div>
        <ul className="mt-7 grid gap-x-12 md:grid-cols-3">
          {control.map(([title, detail]) => <li key={title} className="border-t-[3px] border-[var(--color-mineral)] py-5"><h3 className="crisp-h3 max-w-[18ch]">{title}</h3><p className="mt-3 max-w-[42ch] text-[var(--color-muted)]">{detail}</p></li>)}
        </ul>
      </Section>
      <Section id="solutions" tone="snow">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <h2 className="crisp-h2">Built for businesses without a marketing department.</h2>
            <ul className="crisp-editorial-list mt-6">
              {audiences.map(([who, detail, href]) => (
                <li key={who}>
                  <Link href={href} className="crisp-editorial-link">
                    <span><strong>{who}</strong><span>{detail}</span></span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div id="pilot-access" className="scroll-mt-24">
            <h2 className="crisp-h2">Start with one goal.</h2>
            <p className="crisp-body mt-4 max-w-[42ch] text-[var(--color-muted)]">The pilot suits businesses with services to sell, a website to improve and someone who can review the work.</p>
            <CrispButton href="/pricing" variant="secondary" className="mt-5" event="pricing_intent" eventProps={{ location: "home_pilot_access" }}>What pilot access includes</CrispButton>
            <FaqAccordion items={faq} className="mt-8" />
          </div>
        </div>
      </Section>
      <FinalCtaBand secondaryLabel="See CRISP in action" secondaryHref="/demo" />
      <Section id="featured-insights" tone="alpine" compact>
        <div className="grid gap-5 md:grid-cols-[.7fr_1.3fr] md:gap-12">
          <div>
            <h2 className="crisp-h2">Insights.</h2>
            <Link href="/blog" className="crisp-arrow-link mt-4">Browse all insights <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className="crisp-editorial-list">
            {featuredInsights.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="crisp-editorial-link">
                  <span><strong>{post.title}</strong></span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
