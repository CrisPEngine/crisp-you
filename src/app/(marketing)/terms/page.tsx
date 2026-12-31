import Link from "next/link";
import { currentTerms, currentTermsPath, TERMS_VERSIONS, CURRENT_TERMS_VERSION } from "@/content/terms-versions";
import { createMetadata } from "@/lib/metadata";
import { termsOfServicePage } from "@/content/legal-pages";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { legalContext } from "@/content/legal-context";
import { LegalPageRenderer } from "@/components/marketing/LegalPageRenderer";

export const metadata = createMetadata({
  title: "Terms of Service | CRISP",
  description: termsOfServicePage.description,
  path: termsOfServicePage.path,
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        heading={termsOfServicePage.title}
        body={`The terms that apply when you use crisp.you and app.crispdigital.io. ${termsOfServicePage.updated}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Terms of Service" },
        ]}
      />
      <Section tone="snow" compact>
        <div className="mb-8 max-w-[78ch]">
          <p><strong>Current version: {currentTerms.id}</strong></p>
          <p><Link href={currentTermsPath} className="crisp-arrow-link">Read this exact version</Link></p>
          <ul className="mt-2">{Object.entries(TERMS_VERSIONS).filter(([version]) => version !== CURRENT_TERMS_VERSION).map(([version, entry]) => <li key={version}><Link href={`/terms/${version}`} className="underline underline-offset-4">Historical version: {entry.id}</Link></li>)}</ul>
        </div>
        <LegalPageRenderer page={termsOfServicePage} context={legalContext.terms} />
      </Section>
    </>
  );
}
