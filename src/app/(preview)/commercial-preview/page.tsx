import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/crisp/Footer";
import { PricingView } from "@/components/crisp/pricing/PricingView";
import { commercialPreviewEnabled } from "@/config/deployment";
import { exampleCatalogue } from "@/content/example-catalogue";
import { parseCatalogue } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Launch pricing preview | CRISP", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** The Pricing page as it will look once CRISP is selling, with made-up plans. Never served in production. */
export default function CommercialPreview() {
  if (!commercialPreviewEnabled()) notFound();
  return (
    <>
      <p role="note" className="border-b-4 border-[var(--color-mineral)] bg-[var(--color-summit)] px-[var(--page-gutter)] py-4 font-semibold">Launch preview. The plans, prices and limits below are made up, the currency is a test code, and the buttons are switched off. Nothing here is on sale or proposed.</p>
      <PricingView reading={{ catalogue: parseCatalogue(exampleCatalogue, undefined, true), readAt: 0 }} />
      <Footer />
    </>
  );
}
