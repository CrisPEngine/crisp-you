import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { journeySteps } from "@/content/northline";
import { site } from "@/config/site";

export const metadata = createMetadata({ title: "How It Works | CRISP", description: "Who does what in CRISP: the preparation it takes on, and the decisions that stay with your team.", path: "/how-it-works" });

const crispDoes: Record<string, string> = {
  understand: "Organises your services, customers, goals, voice and rules in Brand Brain.",
  find: "Recommends the next piece of work and shows the evidence and confidence behind it.",
  create: "Gathers research, then prepares the article, search details and a social draft.",
  approve: "Runs its checks and puts one exact revision in front of the reviewer.",
  deliver: "Sends the approved revision to Payload CMS as a draft and answers questions about it.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]} heading="CRISP prepares. You decide." body="Good marketing needs groundwork and judgement. CRISP takes on the first so your team has time for the second." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See a full example", href: "/demo" }} />
      <Section tone="snow">
        <h2 className="sr-only">Who does what</h2>
        <div className="crisp-duties" role="table" aria-label="Who does what at each step">
          <div role="row"><span role="columnheader">Step</span><span role="columnheader">CRISP</span><span role="columnheader">Your team</span></div>
          {journeySteps.map((step) => (
            <div role="row" key={step.id}>
              <span role="rowheader">{step.name}</span>
              <span role="cell"><b>CRISP</b>{crispDoes[step.id]}</span>
              <span role="cell"><b>Your team</b>{step.person}</span>
            </div>
          ))}
        </div>
      </Section>
      <JourneyLinks page="/how-it-works" routes={["product", "trust", "pricing"]} />
      <FinalCtaBand />
    </>
  );
}
