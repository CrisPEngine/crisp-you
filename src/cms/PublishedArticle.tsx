import Link from "next/link";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { StructuredData } from "@/components/marketing/StructuredData";
import { site } from "@/config/site";
import { EditorialContent } from "./EditorialContent";
import type { EditorialDocument } from "./public-content";
import { categories } from "./taxonomy";

export function PublishedArticle({ article }: { article: EditorialDocument }) {
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.dek, datePublished: article.publishedAt, mainEntityOfPage: `${site.url}/blog/${article.slug}` }} />
      <Section tone="alpine" compact>
        <Link href="/blog" className="crisp-arrow-link">← Back to insights</Link>
        <article className="mt-6 max-w-4xl">
          <p className="text-sm text-[var(--color-muted)]">{categories.find(({ id }) => id === article.category)?.name}</p>
          <h1 className="crisp-h1 mt-3">{article.title}</h1>
          <p className="crisp-body mt-4">{article.dek}</p>
          <EditorialContent document={article} />
        </article>
      </Section>
      <FinalCtaBand />
    </>
  );
}
