import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import { state, statusSentence } from "@/content/roadmap";
import { cta, site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Trust: Approval, AI Permissions and Data | CRISP", description: "How CRISP separates preparing work from acting on it: human approval, scoped AI permissions, business data and what we don’t claim yet.", path: "/trust" });

const levels = [
  { title: "CRISP can do this alone", note: "Preparation. Nothing leaves the workspace.", items: ["Compare your services with your pages", "Recommend an opportunity", "Gather research and prepare a draft", "Run checks and report what it found"] },
  { title: "A person decides this", note: "Judgement. The exact points depend on your workflow.", items: ["What to pursue, and what to leave", "Whether a source or a claim is good enough", "Whether a numbered revision is approved", "Which accounts and assistants may connect"] },
  { title: "Only with your authorisation", note: "Action in public. It needs an approval and a connection you made.", items: ["Publish an approved post to a connected Meta account", `Hand an approved draft to your CMS (${state("payload")})`, "Let an AI assistant work with your workspace"] },
] as const;

const safeguards = [
  ["Approval belongs to one version", "Someone approves a draft, somebody else “tidies it up”, and the version that goes out was never agreed.", "A reviewer approves a numbered revision. If the text is then edited in CRISP, the new revision needs its own decision, and publishing to a connected account checks that the two match. Edits made inside another system are outside that control."],
  ["Work only goes where you’ve said it can", "A tool with publishing rights can put a mistake in front of customers.", `CRISP acts through accounts and destinations you connect. Posts to eligible Meta accounts are published after approval. ${statusSentence("payload", "cms-publish")} Making website work live is a separate decision by someone with the right to take it.`],
  ["Uncertainty is shown", "A confident tone hides a weak source.", "Recommendations carry a confidence level and say when demand has been inferred. Checks are designed to flag claims without support. They’re a safeguard and not a guarantee, so the reviewer still reads the work."],
  ["Each business has its own workspace", "One client’s facts turning up in another’s copy.", "Brand Brain, opportunities, drafts and connections belong to one workspace. If separation matters to your decision, ask us how it’s tested."],
  ["Arrival isn’t achievement", "A green tick gets read as proof that the marketing worked.", "CRISP keeps three things apart: what a person approved, what another system confirmed it received, and what happened afterwards. It records the first two. It doesn’t claim the third."],
  ["Assistants work inside agreed permissions", "Connecting an AI assistant can give it far more access than anyone meant.", "A connection to an assistant (through MCP, a standard for linking them) carries only the permissions you grant. Approving and publishing aren’t included because an assistant asks for them. You can see what’s connected and withdraw it."],
] as const;

const faq = [
  { question: "Which AI does CRISP use, and what does it see?", answer: "CRISP uses AI providers to prepare drafts and other work. Brand profiles, prompts and drafts may be processed by them when that’s needed to deliver what you asked for. Our Privacy Policy explains this. If you need to know the current providers or their terms, ask us before you share anything sensitive." },
  { question: "What can Claude or ChatGPT see if we connect it?", answer: "What you allow, in the workspace you connect. Anything it reads is also handled under your agreement with that assistant’s provider, so check their terms as well as ours." },
  { question: "Is CRISP certified to ISO 27001 or SOC 2?", answer: "We don’t claim any security certification. If your procurement process requires one, CRISP isn’t the right fit yet." },
  { question: "Can CRISP guarantee that a draft is accurate?", answer: "No. Checks reduce mistakes and sources make them easier to spot, but a person who knows the subject still needs to read the work. That’s why publishing needs an approval." },
  { question: "What happens to our material if we stop using CRISP?", answer: "Ask us before you start, so it’s settled in your terms. Our Privacy Policy describes retention and your rights over personal data." },
  { question: "Does this website track us?", answer: "Optional analytics stay off until you accept them. You can change your mind from Cookie preferences at the bottom of any page." },
] as const;

export async function generateMetadata() {
  const document = await getPublishedPage("/trust");
  return document ? managedMetadata(document, "/trust") : staticMetadata;
}

export default async function TrustPage() {
  const document = await getPublishedPage("/trust");
  if (document) return <ManagedPage document={document} label="Trust" />;
  return (
    <>
      <PageHero tone="mineral" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Trust" }]} heading="Preparing work and acting on it are different things." body="CRISP does a great deal of the first. Publishing needs a person’s approval and a connection you’ve authorised. This page explains where the line is, how it’s held and what we don’t claim." primaryCta={{ label: cta.primary, href: cta.href }} secondaryCta={{ label: "See the review step", href: "/demo#execute" }} aside={<div className="crisp-on-dark"><ProductShot id="review" detail eager /></div>} />
      <Section tone="snow">
        <h2 className="crisp-h2">Who can do what.</h2>
        <div className="crisp-levels mt-8">
          {levels.map(({ title, note, items }) => (
            <div key={title}>
              <h3 className="crisp-h3">{title}</h3>
              <p className="mt-2">{note}</p>
              <ul className="mt-5">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="alpine">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">The safeguards, and the problem each one addresses.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Where a safeguard depends on your setup, we’ll go through it with you.</p>
        </div>
        <ol className="crisp-safeguards mt-8">
          {safeguards.map(([title, problem, detail]) => <li key={title}><h3 className="crisp-h3">{title}</h3><p>{problem}</p><p>{detail}</p></li>)}
        </ol>
      </Section>
      <Section tone="snow">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="crisp-h2 max-w-[8.7em]">Questions worth asking us.</h2>
            <p className="crisp-body mt-4 max-w-[42ch] text-[var(--color-muted)]">Including the ones where the honest answer is no.</p>
            <ul className="mt-6">
              {[["Privacy Policy", "/privacy"], ["Cookies Policy", "/cookies"], ["Terms of Service", "/terms"], ["Send us a question", "/contact"]].map(([label, href]) => <li key={href}><Link href={href} className="crisp-arrow-link">{label}</Link></li>)}
            </ul>
          </div>
          <FaqAccordion items={faq} />
        </div>
      </Section>
      <JourneyLinks page="/trust" routes={["demo", "integrations", "pricing"]} />
      <FinalCtaBand heading="Ask us the hard questions." body={`Tell us how your team approves work today and what you’d need to see. CRISP is made by ${site.creator}, and we’ll answer by email.`} />
    </>
  );
}
