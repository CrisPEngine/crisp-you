import { getPublishedArticle } from "@/cms/public-content";
import { PublishedArticle } from "@/cms/PublishedArticle";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { getBlogPost, blogPosts, extractArticleFaq } from "@/content/blog";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { ArticleContent, ArticleCta } from "@/components/marketing/ArticleContent";
import { Section } from "@/components/crisp/Section";
import { CrispButton } from "@/components/crisp/Button";
import { site, cta } from "@/config/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    const article = await getPublishedArticle(slug);
    return article ? createMetadata({ title: article.seoTitle ?? article.title, description: article.seoDescription ?? article.dek ?? "", path: `/blog/${slug}` }) : {};
  }

  return createMetadata({
    title: post.seoTitle.replace("CRISP Content Engine", "CRISP"),
    description: post.description,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    const article = await getPublishedArticle(slug);
    if (!article) notFound();
    return <PublishedArticle article={article} />;
  }

  const faqItems = extractArticleFaq(post.blocks);

  return (
    <>
      <StructuredData
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          ...(faqItems.length > 0 ? [faqPageSchema(faqItems)] : []),
        ]}
      />

      <Section tone="alpine" compact>
        <Link
          href="/blog"
          className="inline-flex min-h-10 items-center font-display text-sm font-semibold text-[#52655C] hover:text-[#172522]"
        >
          &larr; Back to insights
        </Link>

        <article className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-display font-semibold uppercase tracking-[0.1em] text-[#52655C]">
              {post.category}
            </span>
            <span aria-hidden="true" className="text-[#52655C]">
              &middot;
            </span>
            <time dateTime={post.publishedAt} className="text-[#52655C]">
              Published{" "}
              {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </div>

          <h1 className="crisp-h1 mt-4 text-[#172522]">{post.title}</h1>

          <div className="mt-10 border-t border-[#D9DED5] pt-8">
            <ArticleContent blocks={post.blocks} />
          </div>

          <ArticleCta label={post.cta} href={site.requestAccessHref} />

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[#D9DED5] pt-8">
            <CrispButton
              href={site.requestAccessHref}
              variant="primary"
              event="cce_blog_cta_click"
            >
              {cta.primary}
            </CrispButton>
            <CrispButton href="/product" variant="secondary">
              Product overview
            </CrispButton>
            <CrispButton href="/integrations" variant="secondary">
              Integrations
            </CrispButton>
          </div>
        </article>
      </Section>

      {post.relatedLinks && post.relatedLinks.length > 0 ? (
        <Section tone="snow" borderTop compact>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#52655C]">
            Related reading
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {post.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-10 items-center rounded-[4px] border border-[#D9DED5] bg-[#F5F4ED] px-4 py-2 font-display text-sm font-semibold text-[#172522] hover:border-[#172522]"
              >
                {link.label} &rarr;
              </Link>
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
