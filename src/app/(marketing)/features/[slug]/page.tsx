import { createMetadata } from "@/lib/metadata";
import {
  getFeatureLandingPage,
  getFeatureLandingSlugs,
} from "@/content/landing-pages/features-pages";
import { faqPageSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { MarketingLandingLayout } from "@/components/marketing/MarketingLandingLayout";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getFeatureLandingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getFeatureLandingPage(slug);
  if (!page) return {};

  return createMetadata({
    title: page.seoTitle,
    description: page.description,
    path: page.path,
  });
}

export default async function FeatureExtraPage({ params }: Props) {
  const { slug } = await params;
  const page = getFeatureLandingPage(slug);
  if (!page) notFound();

  return (
    <>
      {page.faq ? <StructuredData data={faqPageSchema(page.faq)} /> : null}
      <MarketingLandingLayout page={page} />
    </>
  );
}
