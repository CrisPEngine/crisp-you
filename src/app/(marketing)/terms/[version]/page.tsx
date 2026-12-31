import Link from "next/link";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { LegalPageRenderer } from "@/components/marketing/LegalPageRenderer";
import { CURRENT_TERMS_VERSION, TERMS_VERSIONS, findTermsVersion } from "@/content/terms-versions";

type Props = { params: Promise<{ version: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(TERMS_VERSIONS).map(version => ({ version }));
}

export async function generateMetadata({ params }: Props) {
  const { version } = await params;
  const entry = findTermsVersion(version);
  if (!entry) notFound();
  return createMetadata({
    title: `Terms of Service (${entry.id}) | CRISP`,
    description: "Archived, version-specific CRISP terms.",
    path: `/terms/${version}`,
    noIndex: true,
  });
}

export default async function TermsArchivePage({ params }: Props) {
  const { version } = await params;
  const entry = findTermsVersion(version);
  if (!entry) notFound();
  const isCurrent = version === CURRENT_TERMS_VERSION;
  return (
    <>
      <PageHero heading={entry.page.title}
        body={`${entry.id}. ${entry.page.updated}.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service", href: "/terms" }, { label: version }]} />
      <Section tone="snow" compact>
        <p className="mb-8"><Link href="/terms" className="crisp-arrow-link">View current terms and version history</Link></p>
        <LegalPageRenderer page={entry.page} context={isCurrent
          ? "Exact dated version of the terms currently presented for new agreements. A subscription is not purchased by visiting this page."
          : "Historical snapshot, preserved as it was published before the registered business details were corrected. It is not the version for new agreements. Existing agreements remain subject to their accepted terms."} />
      </Section>
    </>
  );
}
