import { getPublishedArticle } from "@/cms/public-content";
import { PublishedArticle } from "@/cms/PublishedArticle";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { articleCard, getBlogPost, blogPosts, extractArticleFaq, type ArticleBlock } from "@/content/blog";
import { legacyArticleAnchors } from "@/content/legacy-anchors";
import { breadcrumbSchema, faqPageSchema, postSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { ArticleContent } from "@/components/marketing/ArticleContent";
import { Section } from "@/components/crisp/Section";
import { Rail } from "@/components/crisp/Rail";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";

const date = (value: string) => new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
/** Reading time from the words on the page, at 220 a minute. */
const minutes = (blocks: ArticleBlock[]) => Math.max(1, Math.round(JSON.stringify(blocks).split(/\s+/).length / 220));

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
    return article ? createMetadata({ title: article.seoTitle ?? article.title, description: article.seoDescription ?? article.dek ?? "", path: `/blog/${slug}`, article: { publishedAt: article.publishedAt ?? undefined, updatedAt: article.updatedAt } }) : {};
  }

  return createMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${slug}`,
    image: { src: articleCard(slug), alt: post.title },
    article: { publishedAt: post.publishedAt, updatedAt: post.updatedAt, section: post.category },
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
  const contents = post.blocks.flatMap((block) => block.type === "heading" && block.id ? [{ id: block.id, label: block.text }] : []);

  return (
    <>
      <StructuredData
        data={[
          postSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          ...(faqItems.length > 0 ? [faqPageSchema(faqItems)] : []),
        ]}
      />

      <header className="crisp-article-head">
        <div className="crisp-container">
          <Link href="/blog" className="crisp-arrow-link text-[var(--color-muted)]"><span aria-hidden="true">←</span> All insights</Link>
          <h1 className="crisp-h1">{post.title}</h1>
          <p className="crisp-body">{post.excerpt}</p>
          <p className="text-sm text-[var(--color-muted)]">By <Link href="/about#insights" rel="author" className="font-semibold text-[var(--color-mineral)] underline underline-offset-4">the CRISP team</Link>. {post.category}. Published <time dateTime={post.publishedAt}>{date(post.publishedAt)}</time>{post.updatedAt && <>, updated <time dateTime={post.updatedAt}>{date(post.updatedAt)}</time></>}. {minutes(post.blocks)} minute read.</p>
        </div>
      </header>
      <Section tone="snow" compact>
        <div className="crisp-article-layout">
          <aside><Rail items={contents} label="In this article" /></aside>
          <article><ArticleContent blocks={post.blocks} anchors={legacyArticleAnchors[slug]} sources={post.sources} /></article>
        </div>
      </Section>
      {post.relatedLinks?.length ? (
        <Section tone="alpine" compact>
          <h2 className="crisp-h3">Read next</h2>
          <ul className="crisp-editorial-list mt-4">
            {post.relatedLinks.map((link) => <li key={link.href}><Link href={link.href} className="crisp-editorial-link"><span><strong>{link.label}</strong></span><span aria-hidden="true">↗</span></Link></li>)}
          </ul>
        </Section>
      ) : null}
      <FinalCtaBand />
    </>
  );
}
