export const categories = [
  { id: "brand-intelligence", name: "Brand intelligence", description: "Brand context, guidelines and research.", journey: ["discover"] },
  { id: "marketing-operations", name: "Marketing operations", description: "Editorial workflows and handoff.", journey: ["evaluate"] },
  { id: "content-governance", name: "Content governance", description: "Review, sources and publishing controls.", journey: ["evaluate"] },
] as const;

export const contentTypes = ["guide", "insight", "case-study"] as const;
export const reservedSlugs = new Set(["admin", "api", "blog", "login", "preview", "search", "feed", "new", "create", "index", "sitemap", "robots"]);
export const articleSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validArticleSlug(slug: unknown): slug is string {
  return typeof slug === "string" && slug.length <= 160 && articleSlugPattern.test(slug) && !reservedSlugs.has(slug);
}
