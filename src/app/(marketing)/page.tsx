import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema, organizationSchema, softwareApplicationSchema, websiteSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { CommercialHero } from "@/components/crisp/CommercialHomepage";
import { Ascent } from "@/components/crisp/ascent/Ascent";
import { CrispButton } from "@/components/crisp/Button";
import { BrandProofComparison } from "@/components/crisp/BrandProofComparison";
import { Capabilities } from "@/components/crisp/capabilities/Capabilities";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { StackArchitecture } from "@/components/crisp/StackArchitecture";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { getBlogPost } from "@/content/blog";

export const metadata = createMetadata({
  title: "CRISP | Intelligence. Orchestrated.",
  description: "CRISP is a marketing intelligence platform. It learns your business, finds the opportunities worth pursuing and coordinates the work, with your team in control.",
  path: "/",
});

const audiences = [
  ["Established small businesses", "You want better enquiries, and nobody’s whole job is marketing.", "/use-cases/founders"],
  ["Lean marketing teams", "More requests arrive than two people can handle, and each one is urgent.", "/use-cases/lean-teams"],
  ["Consultants and advisers", "Your expertise wins the work, and a careless claim could lose it.", "/use-cases/consultants"],
  ["Agencies", "Every client has its own voice, facts and approvals to protect.", "/use-cases/agencies"],
] as const;

const problems = [
  ["Choosing what to do", "Ideas come from meetings, competitors and whoever spoke last. The loudest one wins.", "Ideas are judged against what you sell, what customers need and what your site is missing. You see the reasons before you choose."],
  ["Getting it done", "Someone writes a brief, pastes it into three tools, then corrects a draft that doesn’t know your business.", "Research, drafting, search details and checks start from the same record of your business, and run in sequence."],
  ["Knowing what happened", "The answer is in an inbox, a spreadsheet or somebody’s memory.", "Each decision, version and delivery is recorded, and you can ask about it in plain English."],
] as const;

const featuredInsights = ["how-to-build-a-content-system-for-your-business", "ai-content-with-brand-voice", "content-workflow-for-consultants"].flatMap((slug) => getBlogPost(slug) ?? []);

const faq: readonly FaqItem[] = [
  { question: "How is CRISP different from ChatGPT or another chat tool?", answer: "A chat tool answers the question you ask it. CRISP starts earlier, with what your business sells and what its marketing is missing, and recommends what to work on. It then coordinates the research, drafting, checks and approval, and keeps a record. Many teams will use both." },
  { question: "Do we have to change our website or CMS?", answer: "No. CRISP works alongside the website and CMS you have. Payload CMS is the first connected destination and receives approved work as a draft. WordPress and Webflow are planned. If you use something else, you can take part in the pilot and move approved work across yourself." },
  { question: "Will CRISP publish anything without us?", answer: "No. A person chooses the opportunity, accepts the research and approves one exact version. Approved work reaches your CMS as a draft, and your editor publishes it." },
  { question: "What happens after I request access?", answer: "The CRISP team replies by email. We’ll ask about your business and one marketing goal, tell you whether the pilot is a good fit, and agree scope and terms with you before you commit to anything." },
];

export default function HomePage() {
  return (
    <>
      <PageViewTracker event="landing_view" props={{ page: "/" }} />
      <StructuredData data={[organizationSchema(), websiteSchema(), softwareApplicationSchema(), faqPageSchema(faq)]} />
      <CommercialHero />
      <Section id="why" tone="snow">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Good businesses lose marketing in the gaps.</h2>
          <p className="crisp-body text-[var(--color-muted)]">The knowledge is in people’s heads. Customer questions stay in sales calls. The work is spread across a dozen tools that don’t know about each other. CRISP connects them.</p>
        </div>
        <div className="crisp-versus crisp-versus-large mt-8" role="table" aria-label="How marketing work changes with CRISP">
          <div role="row"><span role="columnheader"><span className="sr-only">Stage</span></span><span role="columnheader">How it usually goes</span><span role="columnheader">With CRISP</span></div>
          {problems.map(([title, usual, crisp]) => (
            <div role="row" key={title}><span role="rowheader">{title}</span><span role="cell"><b aria-hidden="true">How it usually goes</b>{usual}</span><span role="cell"><b aria-hidden="true">With CRISP</b>{crisp}</span></div>
          ))}
        </div>
      </Section>
      <Capabilities />
      <BrandProofComparison />
      <Ascent />
      <StackArchitecture />
      <Section id="solutions" tone="snow">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">For businesses with more expertise than marketing time.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Every business starts somewhere different. Choose the one closest to yours to see what CRISP would look at first.</p>
        </div>
        <ul className="crisp-doors mt-8">
          {audiences.map(([who, detail, href]) => <li key={who}><Link href={href}><strong>{who}</strong><span>{detail}</span><i aria-hidden="true" /></Link></li>)}
        </ul>
      </Section>
      <Section id="pilot-access" tone="alpine">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="crisp-h2 max-w-[14ch]">Start with one marketing goal.</h2>
            <p className="crisp-body mt-4 max-w-[44ch] text-[var(--color-muted)]">CRISP is available by pilot access. We set up Brand Brain with you, look for an opportunity that supports your goal, and take one piece of work through to an approved draft.</p>
            <CrispButton href="/pricing" variant="secondary" className="mt-6" event="pricing_intent" eventProps={{ location: "home_pilot_access" }}>What pilot access includes</CrispButton>
          </div>
          <div><h3 className="sr-only">Common questions</h3><FaqAccordion items={faq} /></div>
        </div>
      </Section>
      <FinalCtaBand />
      <Section id="featured-insights" tone="alpine" compact>
        <div className="grid gap-5 md:grid-cols-[.7fr_1.3fr] md:gap-12">
          <div>
            <h2 className="crisp-h2">Practical reading.</h2>
            <Link href="/blog" className="crisp-arrow-link mt-4">Browse all insights</Link>
          </div>
          <ul className="crisp-editorial-list">
            {featuredInsights.map((post) => <li key={post.slug}><Link href={`/blog/${post.slug}`} className="crisp-editorial-link"><span><strong>{post.title}</strong><span>{post.excerpt}</span></span><span aria-hidden="true">↗</span></Link></li>)}
          </ul>
        </div>
      </Section>
    </>
  );
}
