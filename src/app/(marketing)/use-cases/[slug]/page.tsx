import { createMetadata } from "@/lib/metadata";
import {
  getUseCaseLandingPage,
  getUseCaseLandingSlugs,
} from "@/content/landing-pages/use-cases-pages";
import { faqPageSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { MarketingLandingLayout } from "@/components/marketing/MarketingLandingLayout";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getUseCaseLandingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getUseCaseLandingPage(slug);
  if (!page) return {};

  return createMetadata({
    title: page.seoTitle,
    description: page.description,
    path: page.path,
  });
}

export default async function UseCaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getUseCaseLandingPage(slug);
  if (!page) notFound();

  return (
    <>
      {page.faq ? <StructuredData data={faqPageSchema(page.faq)} /> : null}
      <MarketingLandingLayout page={page} />
    </>
  );
}
