import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { StatusTag } from "@/components/crisp/StatusTag";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import type { ShotId } from "@/content/northline";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Product | CRISP", description: "CRISP is a marketing intelligence platform. It shows what to do next and why, prepares the work, keeps your team in control and reports what happened.", path: "/product" });

const chapters: readonly { id: string; question: string; answer: string; points: readonly string[]; shot: ShotId; link: readonly [string, string] }[] = [
  {
    id: "next", question: "What should we do next?", shot: "opportunity",
    answer: "CRISP compares what you offer with what your marketing already covers, then recommends the piece of work most worth doing.",
    points: ["One clear recommendation, not a list of keywords", "Improvements to pages you have, as well as new ideas", "Popular topics set aside when they don’t match what you sell"],
    link: ["Follow this example", "/demo#find"],
  },
  {
    id: "why", question: "Why does it matter to us?", shot: "brand",
    answer: "Brand Brain holds your services, customers, goals, voice and rules. Every recommendation and draft starts there, so the reasoning is about your business.",
    points: ["Your team confirms what’s true", "Rules apply to every piece of work", "Update it once when the business changes"],
    link: ["Explore Brand Brain", "/features/brand-profile"],
  },
  {
    id: "work", question: "Who has time to make it?", shot: "article",
    answer: "Research your team has accepted becomes an article, its search title and description, and a social draft that makes the same point.",
    points: ["Sources stay attached to the draft", "Search details arrive with the article", "Social posts are drafts for you to use, not automatic publishing"],
    link: ["See a draft take shape", "/demo#create"],
  },
  {
    id: "control", question: "Can we trust what goes out?", shot: "review",
    answer: "Checks run before a reviewer opens the work. Then a person approves one exact revision, or sends it back.",
    points: ["Unsupported claims are flagged for a person", "Any later change needs a new approval", "Your editor still decides when to publish"],
    link: ["Explore editorial review", "/features/content-queue"],
  },
  {
    id: "after", question: "What happened after that?", shot: "inbox",
    answer: "Ask the Inbox. It answers from the records in your workspace, so nobody has to chase a status or read back through a thread.",
    points: ["See what’s waiting, held up or delivered", "Follow up in the same conversation", "Read-only, so asking never changes the work"],
    link: ["Read about the Inbox", "/demo#inbox"],
  },
];

const status = [
  ["In the pilot", "Pilot", ["Brand Brain", "Opportunity discovery with evidence and confidence", "Research and article drafting", "Search titles and descriptions", "Social drafts", "Editorial checks and human approval", "Payload CMS draft delivery", "Inbox questions and status", "Permission-scoped MCP connection"]],
  ["Planned", "Planned", ["WordPress and Webflow delivery", "Wider competitor tracking", "Search and AI answer visibility", "Review and reputation insight", "Growth recommendations and reporting"]],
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
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Product" }]} heading="Know what to do next, and get it done." body="CRISP is the intelligence layer across the marketing tools you already use. It answers the five questions a growing business keeps asking, and does the preparation in between." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See CRISP in action", href: "/demo" }} />
      <nav aria-label="On this page" className="crisp-question-nav">
        <ol className="crisp-container">
          {chapters.map(({ id, question }) => <li key={id}><a href={`#${id}`}>{question}</a></li>)}
        </ol>
      </nav>
      <div className="bg-[var(--color-snow)] py-[var(--section-space)]">
        <div className="crisp-container grid gap-[clamp(4rem,8vw,8rem)]">
          {chapters.map(({ id, question, answer, points, shot, link }, index) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="crisp-chapter" data-flip={index % 2 === 1 || undefined}>
              <div>
                <h2 id={`${id}-title`} className="crisp-h1">{question}</h2>
                <p className="crisp-body mt-5 max-w-[46ch]">{answer}</p>
                <ul className="crisp-points mt-5">{points.map((point) => <li key={point}>{point}</li>)}</ul>
                <Link href={link[1]} className="crisp-arrow-link mt-2">{link[0]}</Link>
              </div>
              <ProductShot id={shot} />
            </section>
          ))}
        </div>
      </div>
      <Section tone="mineral" id="status">
        <h2 className="crisp-h2">What’s ready, and what isn’t.</h2>
        <div className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-[1.4fr_1fr]">
          {status.map(([heading, tag, items]) => (
            <div key={heading}>
              <h3 className="flex items-center gap-3 crisp-h3">{heading} <StatusTag status={tag} label={tag === "Pilot" ? "By request" : "Not available"} surface="dark" /></h3>
              <ul className={tag === "Pilot" ? "mt-4 grid gap-x-10 lg:grid-cols-2" : "mt-4"}>{items.map((item) => <li key={item} className="border-t border-[var(--color-dark-line)] py-3">{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="alpine">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <h2 className="crisp-h2">Where would you start?</h2>
          <ul className="crisp-editorial-list">
            {[["You run the business and the marketing", "Get a priority you can act on this week", "/use-cases/founders"], ["You’re the whole marketing team", "Spend less time deciding and preparing", "/use-cases/lean-teams"], ["You already have a CMS you like", "Keep it, and see what connects today", "/integrations"]].map(([label, text, href]) => <li key={href}><Link href={href} className="crisp-editorial-link"><span><strong>{label}</strong><span>{text}</span></span><span aria-hidden="true">↗</span></Link></li>)}
          </ul>
        </div>
      </Section>
      <JourneyLinks page="/product" routes={["demo", "integrations", "pricing"]} />
      <FinalCtaBand />
    </>
  );
}
