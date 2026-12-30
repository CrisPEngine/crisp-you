import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema, organizationSchema, softwareApplicationSchema, websiteSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { CommercialHero } from "@/components/crisp/CommercialHomepage";
import { Ascent } from "@/components/crisp/ascent/Ascent";
import { CrispButton } from "@/components/crisp/Button";
import { Capabilities } from "@/components/crisp/capabilities/Capabilities";
import { OlderAnchors } from "@/components/crisp/OlderAnchors";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { IntelligenceLayer } from "@/components/crisp/IntelligenceLayer";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { getBlogPost } from "@/content/blog";
import { statusSentence } from "@/content/roadmap";
import { sales } from "@/config/commercial";

export const metadata = createMetadata({
  title: "CRISP | AI marketing intelligence and orchestration",
  description: "Your technology. Your AI. One intelligence layer. CRISP connects the tools and assistants you already use to what your business knows, then coordinates the marketing worth doing.",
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
  ["Getting it done", "Someone explains the business to three tools and an AI assistant, then tidies up the differences.", "Every tool and assistant you connect starts from the same record of your business. One goal becomes an article, a better page and the posts that support them, prepared in order."],
  ["Improving what you have", "The page for your best service hasn’t changed in two years. Nobody remembers writing its search title.", "CRISP recommends a specific change to a page you already have, including the title and description people see in search, with the evidence beside it."],
  ["Knowing what happened", "The answer is in an inbox, a spreadsheet or somebody’s memory.", "Each decision, approval and delivery is recorded, and you can ask about it in plain English."],
] as const;

const featuredInsights = ["how-to-build-a-content-system-for-your-business", "ai-content-with-brand-voice", "content-workflow-for-consultants"].flatMap((slug) => getBlogPost(slug) ?? []);

const faq: readonly FaqItem[] = [
  { question: "We already use Claude or ChatGPT. Why add CRISP?", answer: "Keep using them. An assistant answers the question you ask it. CRISP holds what your business knows, recommends what to work on, coordinates the approvals and keeps the record. Connect a supported assistant through MCP and it can work with that knowledge, within the permissions you grant." },
  { question: "Does my AI subscription pay for the work CRISP does?", answer: `No, they’re separate. When you use Claude or ChatGPT with CRISP, that conversation runs on your plan with that provider. It doesn’t power the work CRISP runs by itself, such as researching or drafting inside your workspace. ${sales.managedAi}` },
  { question: "Do we have to change our website or CMS?", answer: `No. CRISP works alongside the website, CMS and marketing tools you have. ${statusSentence("payload", "wordpress")} For now, you do everything up to approval in CRISP and move finished website work across yourself.` },
  { question: "Will CRISP publish anything without us?", answer: "Publishing needs two things from you: a connection you’ve authorised and an approved version. Approved posts can then go to an eligible Facebook Page or Instagram account. CRISP doesn’t publish to your live website." },
  { question: "What are we buying?", answer: `Not an AI writing tool. Writing is one step of the work. You’re buying CRISP Core: a complete platform for deciding, preparing, approving and tracking marketing. We improve it continuously. Optional modules will add to it later, and you shouldn’t choose CRISP for one that isn’t available. ${statusSentence("reviews", "growth")}` },
  sales.begin,
];

export default function HomePage() {
  return (
    <>
      <PageViewTracker event="landing_view" props={{ page: "/" }} />
      <StructuredData data={[organizationSchema(), websiteSchema(), softwareApplicationSchema(), faqPageSchema(faq)]} />
      <CommercialHero />
      <IntelligenceLayer />
      <Section id="why" tone="alpine">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Good businesses lose marketing in the gaps.</h2>
          <p className="crisp-body text-[var(--color-muted)]">The knowledge is in people’s heads. Customer questions stay in sales calls. Each tool does its own job well, and none of them can see the whole picture.</p>
        </div>
        <div className="crisp-versus crisp-versus-large mt-8" role="table" aria-label="How marketing work changes with CRISP">
          <div role="row"><span role="columnheader"><span className="sr-only">Stage</span></span><span role="columnheader">How it usually goes</span><span role="columnheader">With CRISP</span></div>
          {problems.map(([title, usual, crisp]) => (
            <div role="row" key={title}><span role="rowheader">{title}</span><span role="cell"><b aria-hidden="true">How it usually goes</b>{usual}</span><span role="cell"><b aria-hidden="true">With CRISP</b>{crisp}</span></div>
          ))}
        </div>
      </Section>
      <OlderAnchors ids={["product", "idea-branch"]} />
      <Capabilities />
      <OlderAnchors ids={["how-it-works"]} />
      <Ascent />
      <Section id="solutions" tone="snow" className="scroll-mt-16">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">For businesses with more expertise than marketing time.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Every business starts somewhere different. Choose the one closest to yours to see what CRISP would look at first.</p>
        </div>
        <ul className="crisp-doors mt-8">
          {audiences.map(([who, detail, href]) => <li key={who}><Link href={href}><strong>{who}</strong><span>{detail}</span><i aria-hidden="true" /></Link></li>)}
        </ul>
      </Section>
      <OlderAnchors ids={["pricing"]} />
      <Section id="access" tone="alpine" className="scroll-mt-16">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="crisp-h2 max-w-[14ch]">Start with one marketing goal.</h2>
            <p className="crisp-body mt-4 max-w-[44ch] text-[var(--color-muted)]">CRISP Core is a complete platform, and we keep improving it. Record what’s true about your business in Brand Brain, connect what makes sense and look for the first opportunity that supports your goal.</p>
            <CrispButton href="/pricing" variant="secondary" className="mt-6" event="pricing_intent" eventProps={{ location: "home_access" }}>{sales.pricingLink}</CrispButton>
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
