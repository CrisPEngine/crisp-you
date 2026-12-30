import { getWebsitePayload } from "../src/cms/payload";
import { isolatedCmsTest } from "../src/cms/settings";

if (!isolatedCmsTest()) throw new Error("Use a disposable loopback website CMS database for the review account.");

const email = process.env.WEBSITE_REVIEW_EDITOR_EMAIL;
const password = process.env.WEBSITE_REVIEW_EDITOR_PASSWORD;
if (!email?.endsWith("@example.invalid") || !password || password.length < 16) {
  throw new Error("Use an example.invalid review email and a unique password of at least 16 characters.");
}

const payload = await getWebsitePayload();
try {
  const matching = await payload.count({ collection: "editors", where: { email: { equals: email } }, overrideAccess: true });
  if (matching.totalDocs) throw new Error("That review account already exists.");
  await payload.create({ collection: "editors", data: { email, password, role: "editor" }, overrideAccess: true });
  console.log("Synthetic review account created.");
} finally {
  await payload.db.destroy?.();
}
