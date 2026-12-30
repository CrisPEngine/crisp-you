import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { PricingView } from "@/components/crisp/pricing/PricingView";
import { StructuredData } from "@/components/marketing/StructuredData";
import { sales, selling } from "@/config/commercial";
import { readCatalogue } from "@/lib/catalogue";
import { createMetadata } from "@/lib/metadata";
import { softwareApplicationSchema } from "@/lib/schema";

/** Picks up a new catalogue within five minutes. If one can’t be read, the last good page stays up. */
export const revalidate = 300;

export const metadata = createMetadata({ title: sales.pricingTitle, description: sales.pricingDescription, path: "/pricing" });

export default async function PricingPage() {
  const catalogue = selling ? await readCatalogue() : undefined;
  return (
    <>
      <PageViewTracker event="pricing_view" props={{ page: "/pricing" }} />
      {catalogue && <StructuredData data={softwareApplicationSchema(catalogue)} />}
      <PricingView catalogue={catalogue} />
      <JourneyLinks page="/pricing" routes={["demo", "roadmap", "integrations", "trust"]} />
      <FinalCtaBand heading="Tell us what you want more of." body="Two or three sentences about your business is plenty. We’ll reply about fit and what to do first." />
    </>
  );
}
