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
        <LegalPageRenderer page={termsOfServicePage} context={legalContext.terms} />
      </Section>
    </>
  );
}
