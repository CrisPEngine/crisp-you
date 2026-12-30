import Link from "next/link";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { CorePlatform } from "@/components/crisp/CorePlatform";
import { PhoneFold } from "@/components/crisp/PhoneFold";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { StatusTag } from "@/components/crisp/StatusTag";
import { CrispButton } from "@/components/crisp/Button";
import { Disclosure } from "@/components/crisp/Disclosure";
import { Rail } from "@/components/crisp/Rail";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import type { ShotId } from "@/content/northline";
import { metaAccounts, planned, statusSentence } from "@/content/roadmap";
import { cta } from "@/config/site";

const staticMetadata = createMetadata({ title: "Product: What CRISP Core Does | CRISP", description: "See each part of CRISP with a worked example: Brand Brain, opportunities for new and existing pages, campaign planning, editorial review, the Inbox and connections.", path: "/product" });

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
    answer: "The Idea Engine compares what your customers need with what you offer and what you’ve already covered. It recommends new work and improvements to existing pages, says how confident it is, and is designed to set aside subjects that don’t lead to anything you sell. You can always overrule it.",
    decisions: ["What to work on next, and what to leave", "Whether to write something new or fix a page you have", "How much weight to give a recommendation"],
    example: "For Northline it recommends a kitchen budget guide, suggests a clearer kitchen page and rules out loft conversions. The last one may be popular, but Northline doesn’t offer it.",
    limits: "Demand is sometimes inferred from what was reviewed. When it is, the opportunity says so. A judgement about fit can be wrong, so a person makes the choice. No recommendation promises traffic or revenue.",
    link: ["Follow this decision in the demo", "/demo#discover"],
  },
  {
    id: "content", name: "Planning and content", shot: "article",
    from: "An opportunity you chose, and the research behind it", gives: "A plan, and each piece of it prepared for review",
    problem: "A good idea usually turns into five jobs, done by different people from different briefs.",
    answer: "CRISP turns the opportunity you chose into a plan of related work with one goal behind it. It gathers research and shows you the sources. Then it prepares each piece: an article, a post, or a change to a page you already have. For an existing page, that includes a proposed search title and description, shown beside the evidence for the change, which you apply yourself.",
    decisions: ["What belongs in the plan, and what can wait", "Which sources are good enough to rely on", "What needs your own expertise added", "Whether the angle is right before time goes into wording"],
    example: "Northline’s plan has three parts: a budget guide, a clearer kitchen page that links to it and a Facebook post. All three follow the same rule about prices. The kitchen page also gets a clearer search title and description, because the old ones never mentioned planning or budget.",
    limits: "It prepares the work. It doesn’t replace your designer or photographer. AI can still get a fact wrong, which is why sources stay visible and a person reads the result.",
    link: ["See the work take shape", "/demo#execute"],
  },
  {
    id: "review", name: "Editorial review", shot: "review",
    from: "One numbered revision and your own rules", gives: "Checked work and an approval you can point to",
    problem: "Approval by email leaves nobody sure which version was agreed.",
    answer: "Checks run before a reviewer opens the piece, so their time goes on judgement. They see what passed, what was flagged and what changed. Then they approve that numbered revision or send it back with a reason.",
    decisions: ["Whether this version is ready", "Who should look at a sensitive claim", "What has to change before it goes further"],
    example: "Northline’s editor opens revision 2 and sees that an unsupported claim about timescales was removed. The editor approves it. A later edit in CRISP creates a new revision, which needs its own decision.",
    limits: "It checks against your rules and sources, and it can miss things. It isn’t legal, medical or regulatory advice, and it doesn’t replace your own compliance process.",
    link: ["Explore editorial review", "/features/content-queue"],
  },
  {
    id: "inbox", name: "Inbox", shot: "inbox",
    from: "The records in your workspace", gives: "Straight answers about work in progress",
    problem: "Finding out where something stands takes longer than it should.",
    answer: "Ask the Inbox in plain English. What’s waiting for me? Why did this stop? What happened to the guide? It answers from what was recorded and you can follow up in the same conversation.",
    decisions: ["What needs your attention today", "Who to speak to about a delay", "Whether something is finished or only looks it"],
    example: "Northline’s owner asks what’s waiting. There’s one decision: approve revision 2 of the budget guide. The bathroom page is held up because of a correction nobody has made yet.",
    limits: "The Inbox answers questions about your workspace and nothing else. It’s read-only: it can’t write content, approve a revision or publish. When something needs doing, it takes you to the right screen.",
    link: ["Watch it work in the demo", "/demo#execute"],
  },
  {
    id: "connections", name: "Connections", shot: "delivery",
    from: "Your tools, your AI assistant and the permissions you grant", gives: "Work where it belongs, and a record of its arrival",
    problem: "Your tools and your AI each know a little. None of them knows what the others are doing.",
    answer: `Connect a compatible AI assistant, such as Claude or ChatGPT, and it can work with Brand Brain and your opportunities within the permissions you grant. Approved posts can be published to ${metaAccounts} you’ve connected. CRISP records what each system confirms.`,
    decisions: ["Which accounts and destinations CRISP may use", "What a connected assistant is allowed to see and do", "When website work goes live"],
    example: "Northline’s owner asks their AI assistant what needs deciding this week. It reads the answer from CRISP: the budget guide is ready for approval, and the post that supports it is ready to follow.",
    limits: `Threads depends on the permissions Meta allows, so we confirm it with you first. ${statusSentence("linkedin", "payload", "cms-publish", "wordpress")} A delivery record says where work arrived. It doesn’t measure what the work achieved.`,
    link: ["See what connects today", "/integrations"],
  },
];

const next = planned.filter(({ id }) => ["insights", "competitors", "scheduled", "wordpress"].includes(id));

export async function generateMetadata() {
  const document = await getPublishedPage("/product");
  return document ? managedMetadata(document, "/product") : staticMetadata;
}

export default async function ProductPage() {
  const document = await getPublishedPage("/product");
  if (document) return <ManagedPage document={document} label="Product" />;
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Product" }]} heading="Six parts. One understanding of your business." body="CRISP recommends what marketing to do next, prepares it, takes it through approval and keeps the record. It works alongside the website, tools and AI you already use." primaryCta={{ label: cta.primary, href: cta.href }} secondaryCta={{ label: "See CRISP in action", href: "/demo" }} photo={{ src: "/brand/imagery/ascent/sequence/ridge-wide.webp", position: "60% 40%" }} />
      <Section tone="snow">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">How it fits together.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Each part works from what the one before it established. Your team can step in at any point, and some steps wait until it does.</p>
        </div>
        <PhoneFold label="See each part’s input and output" className="mt-6"><div className="crisp-parts mt-8" role="table" aria-label="The parts of CRISP">
          <div role="row"><span role="columnheader">Part</span><span role="columnheader">Works from</span><span role="columnheader">Gives you</span></div>
          {chapters.map(({ id, name, from, gives }) => (
            <div role="row" key={id}><span role="rowheader"><a href={`#${id}`}>{name}</a></span><span role="cell"><b aria-hidden="true">Works from</b>{from}</span><span role="cell"><b aria-hidden="true">Gives you</b>{gives}</span></div>
          ))}
        </div></PhoneFold>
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
                <PhoneFold label="Decisions it helps you make" className="mt-5">
                  <h3 className="mt-6 font-display text-lg font-semibold max-md:sr-only">Decisions it helps you make</h3>
                  <ul className="crisp-points mt-2">{decisions.map((point) => <li key={point}>{point}</li>)}</ul>
                </PhoneFold>
                <div className="max-w-[34rem] md:mt-5">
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
      <Section tone="snow" id="core">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">CRISP Core today. Modules when you want them.</h2>
          <p className="crisp-body text-[var(--color-muted)]">CRISP Core is available now, within the limits each part lists, with new capabilities released regularly. Optional modules will build on it.</p>
        </div>
        <PhoneFold label="See what’s in Core, and what isn’t" className="mt-6"><CorePlatform detail={false} /></PhoneFold>
      </Section>
      <Section tone="mineral" id="status">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Also planned.</h2>
          <p className="crisp-body text-[var(--color-glacier)]">New capabilities are released regularly. These are planned and aren’t available yet. The roadmap shows everything, including what’s being verified.</p>
        </div>
        <dl className="crisp-direction mt-9">
          {next.map(({ id, name, outcome, status }) => <div key={id}><dt>{name}<StatusTag status={status} surface="dark" /></dt><dd>{outcome}</dd></div>)}
        </dl>
        <CrispButton href="/roadmap" variant="dark-secondary" className="mt-8">See the full roadmap</CrispButton>
      </Section>
      <JourneyLinks page="/product" routes={["demo", "integrations", "roadmap", "pricing"]} />
      <FinalCtaBand heading="See where CRISP would start." body="Tell us what your business sells and what you want more of. We’ll reply by email about what to do first." />
    </>
  );
}
