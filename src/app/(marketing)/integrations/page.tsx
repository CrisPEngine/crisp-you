import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { StatusTag } from "@/components/crisp/StatusTag";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { SectionViewEvent } from "@/components/crisp/SectionViewEvent";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { IntelligenceLayer } from "@/components/crisp/IntelligenceLayer";
import { roadmapReviewed, stage, statusMeaning, statusSentence, type CapabilityId, type Stage } from "@/content/roadmap";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Integrations: AI Assistants, Social and CMS | CRISP", description: "Connect Claude, ChatGPT, Facebook, Instagram and your CMS to CRISP. See what works today, what’s still being verified and how AI costs are kept separate.", path: "/integrations" });

export async function generateMetadata() {
  const document = await getPublishedPage("/integrations");
  return document ? managedMetadata(document, "/integrations") : staticMetadata;
}

const systems: readonly { id: CapabilityId; name: string; what: string; limit: string }[] = [
  { id: "mcp", name: "Claude, ChatGPT and other MCP assistants", what: "Lets a supported assistant work with your CRISP workspace: read what the business knows, look at opportunities and prepare work for approval.", limit: "You choose the permissions. Whether your assistant can connect depends on its provider, your plan and who manages it. We check that with you." },
  { id: "meta", name: "Facebook, Instagram and Threads", what: "Publishes approved posts to accounts you’ve connected.", limit: "For eligible Facebook Pages and Instagram business accounts. Instagram posts need an image, and Reels and Stories aren’t included. Threads depends on the permissions Meta allows, so ask us before you rely on it." },
  { id: "linkedin", name: "LinkedIn", what: "Publishes approved posts to LinkedIn.", limit: "Built, and being tested live again. Until that’s finished, you post the approved draft yourself." },
  { id: "payload", name: "Payload CMS", what: "Receives an approved revision as a draft, then lets CRISP read it back to confirm what was saved.", limit: `Being verified from end to end, including what happens if someone edits the draft at the same time. ${statusSentence("cms-publish")}` },
  { id: "wordpress", name: "WordPress", what: "The same approved-draft delivery, for WordPress sites.", limit: "Not available. Webflow and other systems would follow, each tested separately." },
  { id: "x", name: "X", what: "Publishing approved posts to X.", limit: "Not available. X charges for access, so we’ll add it when the cost makes sense for customers." },
];

const funding: readonly { name: string; status: Stage | "Agreed with your access"; rows: readonly (readonly [string, string])[] }[] = [
  { name: "Your own assistant, through MCP", status: stage("mcp"), rows: [["What it’s for", "Asking questions and preparing work in the assistant you already know."], ["Who pays for the AI", "You do, through your plan with the assistant’s provider."], ["What it can’t do", "Your subscription doesn’t power work that CRISP runs when you’re not in the conversation."]] },
  { name: "AI managed by CRISP", status: "Agreed with your access", rows: [["What it’s for", "Work CRISP runs inside your workspace, such as research and drafting."], ["Who pays for the AI", "It’s part of what we agree with you."], ["What it can’t do", "It isn’t unlimited. The new plans will carry a clear allowance."]] },
  { name: "Your own AI key", status: stage("byok"), rows: [["What it’s for", "The work CRISP runs itself, billed to your account with an AI provider."], ["Who pays for the AI", "You would, directly."], ["What it can’t do", "Anything yet. It isn’t available."]] },
];

const handover = [
  ["You authorise a connection", "Choose the account or the CMS, and the permissions that go with it."],
  ["A person approves a version", "Delivery starts from an approval, so there’s always a name and a version behind it."],
  ["CRISP sends the approved version", "For a connected Facebook Page or Instagram account, it checks that the version still matches before publishing. The same control for website drafts is still being verified."],
  ["The other system answers", "CRISP records the confirmation. If it doesn’t come, the record says the delivery is unconfirmed. Confirmed means it arrived. It doesn’t mean it worked, and results are something you judge separately."],
] as const;

const faq = [
  { question: "Can Claude or ChatGPT approve or publish through CRISP?", answer: "Connecting an assistant doesn’t give it permission to approve or publish. It isn’t granted because the assistant asks for it. You decide what the connection includes, and you can withdraw it." },
  { question: "If I pay for ChatGPT or Claude, is CRISP’s AI free?", answer: "No. Your plan covers the conversations you have in that assistant, including the ones that use CRISP. Work that CRISP runs by itself uses AI that we manage, and we agree what’s included with your access." },
  { question: "We use a CMS that isn’t listed. Is CRISP still useful?", answer: "Yes. Brand Brain, opportunities, planning, review, the Inbox and your AI connection don’t depend on a CMS. You’d move approved website work across yourself. Tell us what you use, because it helps us decide what to connect next." },
  { question: "Does CRISP replace our scheduler, analytics or CRM?", answer: "No. CRISP has a schedule for its own approved work, which isn’t the same as a full social media suite. It recommends, coordinates and checks marketing work. It isn’t a customer database or a reporting suite, and we’ll tell you what it does and doesn’t connect to before you start." },
  { question: "What does “planned” mean?", answer: "We intend to build it and it isn’t available. We don’t give dates for planned connections, and you shouldn’t choose CRISP on the strength of one." },
] as const;

export default async function IntegrationsPage() {
  const document = await getPublishedPage("/integrations");
  if (document) return <ManagedPage document={document} label="Integrations" />;
  return (
    <>
      <PageViewTracker event="integration_detail_view" props={{ page: "/integrations" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Integrations" }]} heading="Your stack stays. The gaps between it close." body="CRISP doesn’t want to be your CMS, your scheduler or your AI assistant. It connects to the ones you’ve chosen, gives them the same knowledge of your business and coordinates what happens next." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See what connects today", href: "#systems" }} />
      <IntelligenceLayer page="/integrations" />
      <Section tone="alpine" id="systems" className="scroll-mt-16">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What connects, and how far.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Last checked on {roadmapReviewed}. <strong>Final verification.</strong> {statusMeaning["Final verification"]} <strong>Planned.</strong> {statusMeaning.Planned}</p>
        </div>
        <ul className="crisp-systems mt-8">
          {systems.map(({ id, name, what, limit }) => (
            <li key={id} id={id} data-planned={stage(id) === "Planned" || undefined}>
              <h3>{name}</h3><StatusTag status={stage(id)} /><p>{what}</p><p>{limit}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="alpine" id="ai" borderTop className="scroll-mt-16">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Three ways to bring the AI. They aren’t the same.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Claude and ChatGPT can work with CRISP through a connection you authorise. That’s different from the AI that runs inside CRISP, and it’s paid for differently.</p>
        </div>
        <div className="crisp-funding">
          {funding.map(({ name, status, rows }) => (
            <div key={name}>
              <h3>{name}</h3>
              {status === "Agreed with your access" ? <p className="font-display font-semibold">{status}</p> : <StatusTag status={status} surface={status === "Available" ? "dark" : "light"} />}
              <dl>{rows.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="mineral" id="handover">
        <SectionViewEvent event="handoff_view" page="/integrations" />
        <div className="crisp-split-head">
          <h2 className="crisp-h2">From approval to confirmation.</h2>
          <p className="crisp-body text-[var(--color-glacier)]">An approval says a version is ready. A connection says where it may go. CRISP needs both before it acts, and then it checks what happened.</p>
        </div>
        <ol className="crisp-sequence crisp-sequence-dark mt-9">{handover.map(([title, detail]) => <li key={title}><h3 className="font-display text-xl font-semibold leading-tight">{title}</h3><p className="mt-2 text-[var(--color-glacier)]">{detail}</p></li>)}</ol>
      </Section>
      <Section tone="snow">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="crisp-h2 max-w-[14ch]">Built to sit between systems.</h2>
            <p className="crisp-body mt-4 max-w-[46ch] text-[var(--color-muted)]">What you know about your business shouldn’t be locked inside one website or one AI tool. CRISP keeps the knowledge, the decisions and the record. The tools around it can be added or changed.</p>
          </div>
          <FaqAccordion items={faq} />
        </div>
      </Section>
      <JourneyLinks page="/integrations" routes={["roadmap", "demo", "trust", "pricing"]} />
      <FinalCtaBand heading="Tell us what you already use." body="Name your CMS, your marketing tools and your AI assistant. We’ll say what connects today and what doesn’t yet." />
    </>
  );
}
