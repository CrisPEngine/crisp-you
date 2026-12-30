import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema, organizationSchema, softwareApplicationSchema, websiteSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { CommercialHero } from "@/components/crisp/CommercialHomepage";
import { Ascent } from "@/components/crisp/ascent/Ascent";
import { CrispButton } from "@/components/crisp/Button";
import { OlderAnchors } from "@/components/crisp/OlderAnchors";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { IntelligenceLayer } from "@/components/crisp/IntelligenceLayer";
import { LaunchOffer } from "@/components/crisp/LaunchOffer";
import { CoreIncluded } from "@/components/crisp/CoreIncluded";
import { Sectors } from "@/components/crisp/Sectors";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { getBlogPost } from "@/content/blog";
import { metaAccounts, state, statusSentence } from "@/content/roadmap";
import { sales, selling } from "@/config/commercial";
import { site } from "@/config/site";

export const metadata = createMetadata({
  title: "CRISP | AI Marketing Software for Growing Businesses",
  description: "Know what marketing to do next, and get it done. CRISP finds opportunities, prepares website and social content in your voice, and coordinates approval and delivery.",
  path: "/",
});

const audiences = [
  ["Small businesses", "/use-cases/founders"],
  ["Lean marketing teams", "/use-cases/lean-teams"],
  ["Consultants and advisers", "/use-cases/consultants"],
  ["Agencies", "/use-cases/agencies"],
] as const;

/** What someone receives, in the order they’d meet it. */
const receive = [
  ["A short list of what to do next", "New ideas, and improvements to pages you already have. Each one comes with its reason."],
  ["The work, prepared", "Articles, website changes and social posts, drafted from your own facts and rules."],
  ["One version to approve", "Someone on your team reads it and says yes. Nothing is published without that."],
  ["Delivery, and a record", `Approved posts go to ${metaAccounts}. You move website work across yourself for now.`],
] as const;

const problems = [
  ["We’re good at what we do, but we hardly ever publish anything.", "Marketing waits for a quiet week, and there isn’t one.", "The article, the page and the posts arrive prepared. You correct them and approve."],
  ["We get enquiries, but not the right ones.", "Subjects get chosen because they’re popular.", "Ideas are judged against what you sell. You see the reasons before you choose."],
  ["Our website is out of date, and nobody has time to improve it.", "Nobody knows where to begin, so nobody does.", "You get one specific change to one page, including the title and description people see in search."],
  ["We know things customers would find useful. It never becomes marketing.", "The best explanations stay in meetings.", "Start from the question customers ask. CRISP researches it and drafts an answer in your voice."],
  ["We keep explaining our business to AI, then correcting what it writes.", "Every tool starts from nothing, every time.", "You explain it once, in Brand Brain: the business knowledge and preferences CRISP remembers. Every draft starts there."],
] as const;

const featuredInsights = ["how-to-build-a-content-system-for-your-business", "ai-content-with-brand-voice", "content-workflow-for-consultants"].flatMap((slug) => getBlogPost(slug) ?? []);

const faq: readonly FaqItem[] = [
  { question: "Do we need Claude or ChatGPT to use CRISP?", answer: "No. CRISP does its own research and drafting. If your team already uses a compatible assistant, you can connect it as well, through a standard called MCP. It can then answer from what CRISP knows about your business, within the permissions you grant." },
  { question: "Who pays for the AI?", answer: `There are two separate arrangements. Work that CRISP runs in your workspace uses AI that we manage. ${sales.managedAi} If you connect your own assistant, those conversations run on your plan with its provider, and that plan doesn’t pay for the work CRISP runs itself.` },
  { question: "Do we have to change our website?", answer: `No. CRISP works alongside the website and tools you have. ${statusSentence("payload", "wordpress")} For now, you move approved website work across yourself.` },
  { question: "Will CRISP publish anything without us?", answer: `No. Publishing needs an account you’ve connected and a version someone on your team has approved. Approved posts can then go to ${metaAccounts}. Threads depends on the permissions Meta allows, so we confirm it with you first. CRISP doesn’t publish to your live website.` },
  sales.begin,
];

/** The offer can close on a date, so the page is rebuilt often enough to notice. */
export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <PageViewTracker event="landing_view" props={{ page: "/" }} />
      <StructuredData data={[organizationSchema(), websiteSchema(), softwareApplicationSchema(), faqPageSchema(faq)]} />
      <CommercialHero />
      <Section id="what" tone="mineral" compact>
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What you’re buying.</h2>
          <p className="crisp-body text-[var(--color-glacier)]">CRISP Core is software your team signs in to. You tell it about your business once. It works out what’s worth doing, prepares it and keeps track of it.</p>
        </div>
        <ol className="crisp-receive mt-7">{receive.map(([title, detail]) => <li key={title}><strong>{title}</strong><span>{detail}</span></li>)}</ol>
      </Section>
      <Section id="why" tone="snow">
        <h2 className="crisp-h2 max-w-[20ch]">Good businesses lose marketing in the gaps.</h2>
        <div className="crisp-versus crisp-versus-said mt-7" role="table" aria-label="How marketing work changes with CRISP">
          <div role="row"><span role="columnheader">The problem</span><span role="columnheader">How it usually goes</span><span role="columnheader">With CRISP</span></div>
          {problems.map(([said, usual, crisp]) => (
            <div role="row" key={said}><span role="rowheader">“{said}”</span><span role="cell"><b aria-hidden="true">How it usually goes</b>{usual}</span><span role="cell"><b aria-hidden="true">With CRISP</b>{crisp}</span></div>
          ))}
        </div>
      </Section>
      <OlderAnchors ids={["product", "idea-branch", "platform", "how-it-works"]} />
      <Ascent />
      <IntelligenceLayer />
      <Section id="solutions" tone="snow" className="scroll-mt-16">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What it could prepare for a business like yours.</h2>
          <p className="crisp-body text-[var(--color-muted)]">For businesses with more expertise than marketing time. Choose the closest one.</p>
        </div>
        <Sectors page="/" />
        <nav aria-label="Solutions" className="crisp-inline-links mt-5"><strong>More for</strong>{audiences.map(([who, href]) => <Link key={href} href={href}>{who}</Link>)}</nav>
      </Section>
      <Section id="control" tone="alpine" compact>
        <h2 className="crisp-h2">You stay in charge of what goes out.</h2>
        <dl className="crisp-facts crisp-facts-light mt-6">
          <div><dt>You approve the exact version</dt><dd>If someone edits it afterwards in CRISP, it needs approving again. <Link href="/trust">How control works</Link></dd></div>
          <div><dt>It connects to what you choose</dt><dd>Facebook, Instagram and AI assistants today. LinkedIn publishing is {state("linkedin")}. <Link href="/integrations">What connects today</Link></dd></div>
          <div><dt>You’ll know who’s behind it</dt><dd>CRISP is made by {site.creator} in Dubai, founded by {site.founder}. <Link href="/about">About us</Link></dd></div>
        </dl>
      </Section>
      <Section id="featured-insights" tone="alpine" compact borderTop>
        <div className="grid gap-4 md:grid-cols-[.7fr_1.3fr] md:gap-12">
          <div>
            <h2 className="crisp-h2">Practical reading.</h2>
            <Link href="/blog" className="crisp-arrow-link mt-2">Browse all insights</Link>
          </div>
          <ul className="crisp-editorial-list">
            {featuredInsights.map((post) => <li key={post.slug}><Link href={`/blog/${post.slug}`} className="crisp-editorial-link crisp-editorial-link-small"><span><strong>{post.title}</strong></span><span aria-hidden="true">↗</span></Link></li>)}
          </ul>
        </div>
      </Section>
      <Section id="access" tone="snow" className="scroll-mt-16">
        <OlderAnchors ids={["pricing"]} />
        <h2 className="crisp-h2 max-w-[18ch]">{selling ? "Start with one marketing goal." : "One product. One price."}</h2>
        <div className="mt-6">
          {selling ? <CrispButton href="/pricing" size="lg" event="pricing_intent" eventProps={{ location: "home_access" }}>{sales.pricingLink}</CrispButton> : <LaunchOffer location="home_offer"><CoreIncluded /></LaunchOffer>}
        </div>
        <div className="mt-10 grid gap-x-16 gap-y-4 lg:grid-cols-[.6fr_1.4fr]"><h3 className="crisp-h3">Common questions</h3><FaqAccordion items={faq} /></div>
      </Section>
    </>
  );
}
