import { createMetadata } from "@/lib/metadata";
import { termsOfServicePage } from "@/content/legal-pages";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { LegalPageRenderer } from "@/components/marketing/LegalPageRenderer";

export const metadata = createMetadata({
  title: "Terms of Service | CRISP",
  description: termsOfServicePage.description,
  path: termsOfServicePage.path,
});

export default function TermsPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <PageHero
        eyebrow="Legal & Terms"
        heading={termsOfServicePage.title}
        body={`${termsOfServicePage.updated}. Preserved terms governing access to crisp.you and app.crispdigital.io.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Terms of Service" },
        ]}
      />
      <Section tone="alpine" compact>
        <LegalPageRenderer page={termsOfServicePage} />
      </Section>
    </>
  );
}
