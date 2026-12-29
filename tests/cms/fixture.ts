export const site = "https://sandbox.example.invalid";
export const externalId = "cce-00000000-0000-4000-8000-000000000001";
export const goldenDigest = "b4c7bb3736d9641095013046ef1e10f2b839a34c3a25edeacdccee82e9d7a568";

export const article = {
  schemaVersion: 1,
  externalId,
  slug: "integration-fixture",
  title: "Synthetic CRISP integration fixture",
  dek: "Fixture summary for create-only testing.",
  category: "content-governance",
  contentType: "guide",
  seoTitle: "Synthetic CRISP integration fixture",
  seoDescription: "Synthetic fixture for draft-only integration.",
  tags: ["integration-fixture"],
  relatedArticleSlugs: [],
  relatedToolSlugs: [],
  sources: [{ title: "Synthetic reference", url: "https://example.invalid/reference", publisher: "Fixture Publisher" }],
  featured: false,
  pillar: false,
  reviewRequired: true,
  body: [{ type: "richText", markdown: "This is a synthetic CRISP integration fixture." }],
};
