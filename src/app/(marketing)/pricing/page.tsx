import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { PricingView } from "@/components/crisp/pricing/PricingView";
import { StructuredData } from "@/components/marketing/StructuredData";
import { sales, selling } from "@/config/commercial";
import { readCatalogue } from "@/lib/catalogue";
import { createMetadata } from "@/lib/metadata";
import { softwareApplicationSchema } from "@/lib/schema";

/** Asks for the catalogue again every five minutes. If it can’t be read, the page shows no plans or prices. */
export const revalidate = 300;

export const metadata = createMetadata({ title: sales.pricingTitle, description: sales.pricingDescription, path: "/pricing" });

export default async function PricingPage() {
  const reading = selling ? await readCatalogue() : undefined;
  return (
    <>
      <PageViewTracker event="pricing_view" props={{ page: "/pricing" }} />
      {!(selling && !reading) && <StructuredData data={softwareApplicationSchema(reading?.catalogue)} />}
      <PricingView reading={reading} unavailable={selling && !reading} />
      <JourneyLinks page="/pricing" routes={["demo", "roadmap", "integrations", "trust"]} />
      <FinalCtaBand heading="Tell us what you want more of." body="An email address and a line about your business is enough. We’ll confirm whether CRISP fits, the price and the terms." />
    </>
  );
}
