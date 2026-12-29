import { Section } from "@/components/crisp/Section";
import { PageHero } from "@/components/crisp/PageHero";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { createMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import { EditorialContent } from "./EditorialContent";
import type { EditorialDocument } from "./public-content";

export function managedMetadata(document: EditorialDocument, path: string) {
  return createMetadata({ title: document.seoTitle ?? document.title, description: document.seoDescription ?? document.intro ?? "", path });
}

export function ManagedPage({ document, label }: { document: EditorialDocument; label: string }) {
  return (
    <>
      <PageHero tone="mineral" heading={document.title} body={document.intro ?? ""} breadcrumbs={[{ label: "Home", href: "/" }, { label }]} primaryCta={{ href: site.requestAccessHref, label: "Request access" }} />
      <Section tone="alpine" compact><EditorialContent document={document} /></Section>
      <FinalCtaBand />
    </>
  );
}
