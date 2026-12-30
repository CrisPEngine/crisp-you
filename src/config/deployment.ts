export function isHostedPreview() {
  return process.env.VERCEL_ENV === "preview"
    || (process.env.VERCEL === "1" && process.env.VERCEL_ENV !== "production");
}

export function creativeReviewEnabled() {
  if (process.env.VERCEL_ENV === "production") return false;
  if (isHostedPreview()) return ["review/crisp-ascent", "review/crisp-commercial"].includes(process.env.VERCEL_GIT_COMMIT_REF ?? "");
  return process.env.CRISP_CREATIVE_REVIEW === "true";
}

/** The launch version of Pricing, with example plans. Protected previews and local work only. */
export function commercialPreviewEnabled() {
  return process.env.VERCEL_ENV !== "production" && (isHostedPreview() || process.env.NODE_ENV !== "production" || process.env.CRISP_COMMERCIAL_PREVIEW === "true");
}
