import Link from "next/link";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { StatusTag } from "@/components/crisp/StatusTag";
import { Disclosure } from "@/components/crisp/Disclosure";
import { Rail } from "@/components/crisp/Rail";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import type { ShotId } from "@/content/northline";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Product | CRISP", description: "How the CRISP platform fits together: Brand Brain, the Idea Engine, research and content, editorial review, the Inbox and connections to the tools you use.", path: "/product" });

type Chapter = {
  id: string; name: string; from: string; gives: string;
  problem: string; answer: string; decisions: readonly string[];
  example: string; limits: string; shot: ShotId; link: readonly [string, string];
};

const chapters: readonly Chapter[] = [
  {
    id: "brand-brain", name: "Brand Brain", shot: "brand",
    from: "What your team knows and confirms", gives: "One record of the business that everything else reads",
    problem: "Every new writer, agency and tool has to learn your business again.",
    answer: "Brand Brain holds the facts that decide whether marketing is any good: what you sell, who it’s for, what you’re trying to achieve, how you sound and what you’d never claim. Your team confirms them once and keeps them current.",
    decisions: ["Which services deserve attention this quarter", "Which claims are allowed, and which need proof", "Whether a draft sounds like the business"],
    example: "Northline adds a rule that it never quotes prices before a survey. The budget guide then explains what affects the cost without giving a figure, and review checks for it.",
    limits: "It knows what your team has told it and confirmed. It doesn’t guess at missing facts, so a thin record gives thinner recommendations.",
    link: ["Explore Brand Brain", "/features/brand-profile"],
  },
  {
    id: "idea-engine", name: "Idea Engine", shot: "signals",
    from: "Brand Brain, your existing pages and market signals", gives: "Prioritised opportunities, each with its reasons",
    problem: "There’s always something you could publish. It’s harder to know what would help.",
    answer: "The Idea Engine compares what your customers need with what you offer and what you’ve already covered. It recommends new work and improvements to existing pages, says how confident it is, and sets aside subjects that don’t lead to anything you sell.",
    decisions: ["What to work on next, and what to leave", "Whether to write something new or fix a page you have", "How much weight to give a recommendation"],
    example: "For Northline it recommends a kitchen budget guide, suggests a clearer kitchen page and rules out loft conversions. The last one may be popular, but Northline doesn’t offer it.",
    limits: "Demand is sometimes inferred from what was reviewed. When it is, the opportunity says so. No recommendation promises traffic or revenue.",
    link: ["Follow this decision in the demo", "/demo#discover"],
  },
  {
    id: "content", name: "Research and content", shot: "article",
    from: "An opportunity you chose and sources you accepted", gives: "An article, its search details and a social draft",
    problem: "The research, the draft, the search listing and the social post are usually four separate jobs.",
    answer: "CRISP gathers research for the opportunity you chose and shows you the sources. Once you’ve accepted them, it prepares the article with its search title, description and a supporting post. They share the same facts, so they don’t contradict one another.",
    decisions: ["Which sources are good enough to rely on", "What needs your own expertise added", "Whether the angle is right before time goes into wording"],
    example: "Northline’s guide needed to say how long a kitchen takes. No reliable source was found, so the claim was left out and the team was told.",
    limits: "Social posts are drafts for you to publish yourself. Images aren’t part of the standard pilot.",
    link: ["See the work take shape", "/demo#execute"],
  },
  {
    id: "review", name: "Editorial review", shot: "review",
    from: "One numbered revision and your own rules", gives: "Checked work and an approval you can point to",
    problem: "Approval by email leaves nobody sure which version was agreed.",
    answer: "Checks run before a reviewer opens the piece, so their time goes on judgement. They see what passed, what was flagged and what changed. Then they approve that exact revision or send it back with a reason.",
    decisions: ["Whether this version is ready", "Who should look at a sensitive claim", "What has to change before it goes further"],
    example: "Northline’s editor opens revision 2 and sees that an unsupported claim about timescales was removed. If someone changes the text after approval, it returns for review.",
    limits: "It checks against your rules and sources. It isn’t legal, medical or regulatory advice, and it doesn’t replace your own compliance process.",
    link: ["Explore editorial review", "/features/content-queue"],
  },
  {
    id: "inbox", name: "Inbox", shot: "inbox",
    from: "The records in your workspace", gives: "Straight answers about work in progress",
    problem: "Finding out where something stands takes longer than it should.",
    answer: "Ask the Inbox in plain English. What’s waiting for me? Why did this stop? What happened to the guide? It answers from what was recorded and you can follow up in the same conversation.",
    decisions: ["What needs your attention today", "Who to speak to about a delay", "Whether something is finished or only looks it"],
    example: "Northline’s owner asks what’s waiting. There’s one decision: approve revision 2 of the budget guide. The bathroom page is held up because of a correction nobody has made yet.",
    limits: "The Inbox is read-only. It can’t write content, approve a revision or publish.",
    link: ["Watch it work in the demo", "/demo#execute"],
  },
  {
    id: "connections", name: "Connections", shot: "delivery",
    from: "An approved revision and a destination you authorised", gives: "A draft in your CMS and a record of its arrival",
    problem: "Work that’s approved in one place still has to be moved, checked and tracked in another.",
    answer: "CRISP sends the approved revision to an authorised CMS as a draft and waits for the CMS to confirm it. A permission-scoped MCP connection lets an approved assistant work with your CRISP workspace too.",
    decisions: ["Which destinations CRISP may use", "What a connected assistant is allowed to see and do", "When a draft goes live"],
    example: "Northline authorises its Payload CMS. The approved guide arrives there as a draft, the CMS confirms it, and the editor decides when to publish.",
    limits: "Payload CMS and MCP are in the pilot. WordPress and Webflow are planned. CRISP doesn’t publish to your live site.",
    link: ["See what connects today", "/integrations"],
  },
];

const planned = [
  ["Reviews and reputation", "Notice what customers praise or question, and use it when choosing what to say next."],
  ["Competitive monitoring", "Follow changes in your market continuously. Today’s research looks at competitors when an opportunity needs it."],
  ["Search and AI discovery", "See how you appear in search results and in AI answers, and where an improvement would matter."],
  ["Performance insight", "Bring results back to the opportunity that prompted the work, so the next decision is better informed."],
  ["Growth intelligence", "Look across services, customers and results to suggest where to concentrate."],
  ["Campaign coordination", "Plan several related pieces around one goal, with the same reasons and approvals."],
] as const;

export async function generateMetadata() {
  const document = await getPublishedPage("/product");
  return document ? managedMetadata(document, "/product") : staticMetadata;
}

export default async function ProductPage() {
  const document = await getPublishedPage("/product");
  if (document) return <ManagedPage document={document} label="Product" />;
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Product" }]} heading="One platform, from business knowledge to finished work." body="CRISP is the intelligence and orchestration layer for your marketing. Six parts share one understanding of your business, so what you learn in one place is used in the next." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See CRISP in action", href: "/demo" }} photo={{ src: "/brand/imagery/ascent/sequence/ridge-wide.webp", position: "60% 40%" }} />
      <Section tone="snow">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">How it fits together.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Each part works from what the one before it established. Your team can step in at any point, and has to at several.</p>
        </div>
        <div className="crisp-parts mt-8" role="table" aria-label="The parts of CRISP">
          <div role="row"><span role="columnheader">Part</span><span role="columnheader">Works from</span><span role="columnheader">Gives you</span></div>
          {chapters.map(({ id, name, from, gives }) => (
            <div role="row" key={id}><span role="rowheader"><a href={`#${id}`}>{name}</a></span><span role="cell"><b aria-hidden="true">Works from</b>{from}</span><span role="cell"><b aria-hidden="true">Gives you</b>{gives}</span></div>
          ))}
        </div>
      </Section>
      <div className="bg-[var(--color-alpine)]">
        <Rail items={chapters.map(({ id, name }) => ({ id, label: name }))} label="Parts of the platform" className="crisp-rail-bar" />
        <div className="crisp-container grid gap-[clamp(4.5rem,9vw,9rem)] py-[var(--section-space)]">
          {chapters.map(({ id, name, problem, answer, decisions, example, limits, shot, link }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="crisp-chapter">
              <div>
                <h2 id={`${id}-title`} className="crisp-h2 crisp-chapter-title">{name}</h2>
                <p className="mt-4 max-w-[30ch] font-display text-[clamp(1.2rem,1.8vw,1.5rem)] font-semibold leading-[1.25] tracking-[-.015em]">{problem}</p>
                <p className="crisp-body mt-4 max-w-[52ch]">{answer}</p>
                <h3 className="mt-6 font-display text-lg font-semibold">Decisions it helps you make</h3>
                <ul className="crisp-points mt-2">{decisions.map((point) => <li key={point}>{point}</li>)}</ul>
                <div className="mt-5 max-w-[34rem]">
                  <Disclosure summary="An example from Northline Interiors">{example}</Disclosure>
                  <Disclosure summary="Where it stops">{limits}</Disclosure>
                </div>
                <Link href={link[1]} className="crisp-arrow-link mt-3">{link[0]}</Link>
              </div>
              <div className="crisp-chapter-shot"><ProductShot id={shot} className="crisp-unmask" /></div>
            </section>
          ))}
        </div>
      </div>
      <Section tone="mineral" id="status">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What’s next for the platform.</h2>
          <p className="crisp-body text-[var(--color-glacier)]">All six parts above are in the pilot. The areas below are where CRISP is heading. They’re planned, they aren’t available, and we won’t put dates on them until they’ve been tested.</p>
        </div>
        <dl className="crisp-direction mt-9">
          {planned.map(([title, detail]) => <div key={title}><dt>{title}<StatusTag status="Planned" surface="dark" /></dt><dd>{detail}</dd></div>)}
        </dl>
      </Section>
      <JourneyLinks page="/product" routes={["demo", "integrations", "pricing"]} />
      <FinalCtaBand heading="See where CRISP would start." body="Tell us what your business sells and what you want more of. We’ll reply by email about whether the pilot fits." />
    </>
  );
}
