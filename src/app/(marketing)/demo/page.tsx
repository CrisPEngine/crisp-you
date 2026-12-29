import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { WorkflowWalkthrough } from "@/components/crisp/WorkflowWalkthrough";
import { ProductMedia } from "@/components/crisp/ProductMedia";
import { BrandProofComparison } from "@/components/crisp/BrandProofComparison";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";

export const metadata = createMetadata({
  title: "See CRISP in action | CRISP",
  description: "Explore the CRISP editorial pilot through a brand brief, research, a draft comparison, human review and controlled Payload draft handoff.",
  path: "/demo",
});

export default function DemoPage() {
  return (
    <>
      <PageViewTracker event="demo_view" props={{ page: "/demo" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Demo" }]}
        heading="See CRISP in action."
        body="Walk through an illustrative project handover. See how brand context changes the draft, where an editor reviews it and what the CMS receives." />
      <ProductMedia slot="walkthrough" />
      <WorkflowWalkthrough page="/demo" />
      <BrandProofComparison analyticsPage="/demo" />
      {(["brand-brain", "research", "draft", "review", "handoff"] as const).map((slot) => (
        <ProductMedia key={slot} slot={slot} />
      ))}
      <JourneyLinks page="/demo" routes={["integrations", "pricing"]} />
      <FinalCtaBand heading="Try it with your own brief." body="Tell us what your team needs to produce and where it goes. We’ll discuss the pilot and the right next step." secondaryLabel="Explore the product" secondaryHref="/product" />
    </>
  );
}
