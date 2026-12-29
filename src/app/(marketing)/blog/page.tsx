import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { listPublishedArticles } from "@/cms/public-content";
import { categories } from "@/cms/taxonomy";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { blogPosts } from "@/content/blog";
import { blogSchema, breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Insights & Editorial Guides | CRISP",
  description:
    "Practical guides on brand context, AI editorial workflows, human review and structured content systems for founders, consultants and marketing teams.",
  path: "/blog",
});

export default async function BlogPage() {
  const published = (await listPublishedArticles()).flatMap((article) => article.slug && article.publishedAt ? [{
    slug: article.slug, title: article.title, excerpt: article.dek, publishedAt: article.publishedAt,
    category: categories.find(({ id }) => id === article.category)?.name ?? "Editorial",
  }] : []);
  const posts = [...published, ...blogPosts];
  return (
    <>
      <StructuredData
        data={[
          blogSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Insights"
        heading="Field notes on brand and editorial work."
        body="Guides on building repeatable content systems, maintaining brand voice with AI and keeping human review at the centre of publishing."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        primaryCta={{
          label: cta.primary,
          href: site.requestAccessHref,
          event: "cce_blog_cta_click",
        }}
        secondaryCta={{ label: "See side-by-side proof", href: "/#proof" }}
      />

      <Section tone="snow">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between border-t border-[var(--color-stone)] pb-4 pt-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display font-semibold uppercase tracking-[0.08em] text-[#52655C]">
                    {post.category}
                  </span>
                  <time
                    dateTime={post.publishedAt}
                    className="text-[#52655C] tabular-nums"
                  >
                    {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#172522]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:underline hover:underline-offset-4"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#52655C]">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-display text-sm font-semibold text-[#172522] underline underline-offset-4 hover:text-[#52655C]"
                >
                  Read article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <JourneyLinks page="/blog" routes={["demo", "product"]} />
      <FinalCtaBand />
    </>
  );
}
