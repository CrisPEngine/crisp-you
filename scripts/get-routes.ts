/** Prints the route registry, article anchors and llms files as JSON for the route scripts. */
import { site } from "../src/config/site";
import { blogPosts } from "../src/content/blog";
import { legacyArticleAnchors } from "../src/content/legacy-anchors";
import { llmsFullText, llmsText } from "../src/content/llms";
import { publicRoutes } from "../src/content/routes";

console.log(JSON.stringify({
  canonicalOrigin: site.url,
  sitemapPaths: publicRoutes.map(({ path }) => path),
  routes: publicRoutes,
  articles: blogPosts.map(({ slug, publishedAt, blocks }) => ({ slug, publishedAt, anchors: blocks.flatMap((block) => block.type === "heading" && block.id ? [block.id] : []) })),
  legacyArticleAnchors,
  llms: { "/llms.txt": llmsText(), "/llms-full.txt": llmsFullText() },
}));
