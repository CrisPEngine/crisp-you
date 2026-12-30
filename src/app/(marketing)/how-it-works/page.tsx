import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { Disclosure } from "@/components/crisp/Disclosure";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { journeySteps } from "@/content/northline";
import { site } from "@/config/site";

export const metadata = createMetadata({ title: "How CRISP Works: Who Prepares and Who Decides | CRISP", description: "Who does what in CRISP: the preparation it takes on, the decisions that stay with your team and the points where work stops and waits for a person.", path: "/how-it-works" });

const stops = [
  ["Nobody has chosen the opportunity", "A recommendation is only advice until a person decides it’s worth pursuing. You can say no, or not now, and give a reason."],
  ["The research needs a closer look", "Sources are shown with the work. Where your workflow includes a research review, the piece waits for it. If a source is weak, reject it and say why."],
  ["A claim can’t be supported", "The checks are designed to flag it, so the reviewer can remove it or find the source. They won’t catch everything. You might know the answer yourself, in which case add it."],
  ["Someone edited an approved piece", "The approval belonged to the earlier revision. When the text is edited in CRISP, the new revision needs its own decision before it’s published to a connected account."],
  ["The other system hasn’t confirmed", "CRISP waits for an answer from the tool it sent the work to. Until then the record doesn’t call it delivered."],
] as const;

const week = [
  ["Look", "Read the recommendation and its reasons. Say yes, no or not now."],
  ["Correct", "Look at the sources, and add the thing only your team would know."],
  ["Approve", "Read one finished version with the checks already done. Approve it or send it back."],
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]} heading="CRISP prepares. You decide." body="Good marketing takes groundwork and judgement. CRISP coordinates the first, across your tools and your AI, so the people who know the business can spend their time on the second." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See a full example", href: "/demo" }} />
      <Section tone="snow">
        <h2 className="crisp-h2">Who does what.</h2>
        <div className="crisp-duties mt-8" role="table" aria-label="Who does what at each stage">
          <div role="row"><span role="columnheader">Stage</span><span role="columnheader">CRISP</span><span role="columnheader">Your team</span></div>
          {journeySteps.map((step) => (
            <div role="row" key={step.id}>
              <span role="rowheader">{step.name}</span>
              <span role="cell"><b aria-hidden="true">CRISP</b>{step.crisp}</span>
              <span role="cell"><b aria-hidden="true">Your team</b>{step.person}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="mineral">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="crisp-h2 max-w-[14ch]">Where the work stops and waits.</h2>
            <p className="crisp-body mt-4 max-w-[42ch] text-[var(--color-glacier)]">Orchestration is as much about stopping as it is about moving. Which of these apply depends on the workflow you’ve set up. Publishing always needs its own approval and permission.</p>
          </div>
          <div>{stops.map(([title, detail]) => <Disclosure key={title} summary={title}>{detail}</Disclosure>)}</div>
        </div>
      </Section>
      <Section tone="alpine">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What it asks of you.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Three short sessions for each piece of work, with the preparation done in between. How long each one takes depends on the subject and how sure you are.</p>
        </div>
        <ol className="crisp-sequence mt-8">{week.map(([title, detail]) => <li key={title}><h3 className="crisp-h3">{title}</h3><p className="mt-2 max-w-[40ch] text-[var(--color-muted)]">{detail}</p></li>)}</ol>
      </Section>
      <JourneyLinks page="/how-it-works" routes={["product", "trust", "pricing"]} />
      <FinalCtaBand />
    </>
  );
}
