import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { ControlledHandoff } from "@/components/crisp/ControlledHandoff";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site } from "@/config/site";

export const metadata = createMetadata({ title: "How It Works | CRISP", description: "Walk through the CRISP editorial pilot from brand context and research to a reviewed draft and CMS handoff.", path: "/how-it-works" });

export default function HowItWorksPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]} heading="How a brief becomes a reviewed draft." body="The CRISP pilot brings what your brand knows into a repeatable editorial workflow. A person reviews the work before it goes to a supported destination." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See the proof", href: "/#proof" }} />
      <ControlledHandoff analyticsPage="/how-it-works" />
      <FinalCtaBand heading="Bring a brief and a draft you’d like to improve." secondaryLabel="Explore the product" />
    </>
  );
}
