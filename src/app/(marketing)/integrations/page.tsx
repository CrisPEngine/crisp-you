import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { StatusTag } from "@/components/crisp/StatusTag";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { SectionViewEvent } from "@/components/crisp/SectionViewEvent";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Integrations | CRISP", description: "How CRISP works with the CMS and marketing tools you already use, what connects in the pilot today and what’s planned.", path: "/integrations" });

export async function generateMetadata() {
  const document = await getPublishedPage("/integrations");
  return document ? managedMetadata(document, "/integrations") : staticMetadata;
}

const systems = [
  { name: "Payload CMS", status: "Pilot", what: "Receives an approved revision as a draft and confirms that it arrived.", limit: "The connection is limited to the destination you authorise. An editor publishes from Payload." },
  { name: "MCP connection", status: "Pilot", what: "Lets an approved AI assistant work with your CRISP workspace. MCP is an open standard for connecting assistants to other software.", limit: "It works inside permissions you agree. We confirm the exact scope with each pilot team." },
  { name: "WordPress", status: "Planned", what: "The same approved-draft delivery, for WordPress sites.", limit: "Not available. We’ll test it separately before calling it a pilot." },
  { name: "Webflow", status: "Planned", what: "The same approved-draft delivery, for Webflow sites.", limit: "Not available. We’ll test it separately before calling it a pilot." },
] as const;

const handover = [
  ["You authorise a destination", "Choose the CMS and collection. CRISP can’t send work anywhere else."],
  ["A person approves a revision", "Delivery starts from an approval, so there’s always a name and a version behind it."],
  ["CRISP sends that version", "The text that was approved is the text that’s sent. It’s created as a draft."],
  ["The CMS confirms", "CRISP records the confirmation. If it doesn’t come, the record shows the delivery as unconfirmed."],
  ["Your editor publishes", "That happens in the CMS, with the permissions and preview you already use."],
] as const;

const faq = [
  { question: "We use a CMS that isn’t listed. Can we still take part?", answer: "Yes. Brand Brain, opportunities, research, drafting, review and the Inbox don’t depend on a connector. You’d move the approved work into your CMS yourself. Tell us what you use when you request access, because it helps us decide what to connect next." },
  { question: "Does CRISP replace our scheduler, analytics or CRM?", answer: "No. Keep them. CRISP decides, prepares and tracks marketing work. It isn’t a scheduler, a reporting suite or a customer database, and the pilot doesn’t connect to them." },
  { question: "Can an AI assistant approve or publish through MCP?", answer: "Approval belongs to a person, and CRISP doesn’t publish to a live site. What a connected assistant can see or do is agreed with you first. Ask us for the current list before you rely on it." },
  { question: "What does “planned” mean?", answer: "We intend to build it and it isn’t available. We don’t give dates for planned connections, and you shouldn’t choose CRISP on the strength of one." },
] as const;

export default async function IntegrationsPage() {
  const document = await getPublishedPage("/integrations");
  if (document) return <ManagedPage document={document} label="Integrations" />;
  return (
    <>
      <PageViewTracker event="integration_detail_view" props={{ page: "/integrations" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Integrations" }]} heading="Works with the website you already have." body="CRISP doesn’t want to be your CMS. It works out what should happen next, coordinates the work and hands the approved result to the system where it belongs." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See what connects today", href: "#systems" }} aside={<ProductShot id="delivery" eager />} />
      <Section tone="snow" id="systems" className="scroll-mt-16">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What connects, and how far.</h2>
          <p className="crisp-body text-[var(--color-muted)]">The status describes what’s true today. “Pilot” means pilot teams can use it, within limits. “Planned” means you can’t use it yet.</p>
        </div>
        <ul className="crisp-systems mt-8">
          {systems.map(({ name, status, what, limit }) => (
            <li key={name} data-planned={status === "Planned" || undefined}>
              <h3>{name}</h3><StatusTag status={status} /><p>{what}</p><p>{limit}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="mineral" id="handover">
        <SectionViewEvent event="handoff_view" page="/integrations" />
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What happens when work is delivered.</h2>
          <p className="crisp-body text-[var(--color-glacier)]">Sending and publishing are separate actions, taken in separate systems. That’s deliberate. It keeps the final decision where your editors already make it.</p>
        </div>
        <ol className="crisp-sequence crisp-sequence-dark mt-9">{handover.map(([title, detail]) => <li key={title}><h3 className="font-display text-xl font-semibold leading-tight">{title}</h3><p className="mt-2 text-[var(--color-glacier)]">{detail}</p></li>)}</ol>
      </Section>
      <Section tone="alpine">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="crisp-h2 max-w-[14ch]">Built to sit between systems.</h2>
            <p className="crisp-body mt-4 max-w-[46ch] text-[var(--color-muted)]">Your understanding of the business shouldn’t be locked inside one website or one writing tool. CRISP keeps the knowledge, the decisions and the record, and treats each destination as something that can be added or changed.</p>
          </div>
          <FaqAccordion items={faq} />
        </div>
      </Section>
      <JourneyLinks page="/integrations" routes={["demo", "trust", "pricing"]} />
      <FinalCtaBand heading="Tell us what you already use." body="We’ll say what connects today, what doesn’t yet, and whether the pilot is still worth your time." />
    </>
  );
}
