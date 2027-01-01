import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { articleCard, blogPosts } from "../src/content/blog";
const legalPages = ["src/content/legal-pages.ts"];
import { compareLandingPages } from "../src/content/landing-pages/compare-pages";
import { featureLandingPages } from "../src/content/landing-pages/features-pages";
import { useCaseLandingPages } from "../src/content/landing-pages/use-cases-pages";
import { llmsFullText, llmsText } from "../src/content/llms";
import { available, building, planned, statusSentence } from "../src/content/roadmap";
import { sectors } from "../src/content/sectors";
import { legalRoutes, publicRoutes } from "../src/content/routes";
import { legalPagesByKey } from "../src/content/legal-pages";
import { legalContext } from "../src/content/legal-context";
import { CURRENT_TERMS_VERSION, currentTerms, findTermsVersion, TERMS_VERSIONS } from "../src/content/terms-versions";
import { articleSchema, postSchema, softwareApplicationSchema } from "../src/lib/schema";

const files = (dir: string): string[] => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : /\.tsx?$/.test(path) ? [path] : [];
});
const copy = [...files("src/content"), ...files("src/app/(marketing)"), ...files("src/components")]
  .filter((path) => !legalPages.includes(path) && !/product-evidence|creative-|immersive|FirstPartyRecord/.test(path))
  .map((path) => ({ path, text: readFileSync(path, "utf8") }));
const using = (pattern: RegExp, except: readonly string[] = []) => copy.filter(({ path, text }) => !except.includes(path) && pattern.test(text)).map(({ path }) => path);

test("a capability’s status is written only in the registry", () => {
  const registry = ["src/content/roadmap.ts"];
  assert.deepEqual(using(/in final (checks|verification)/i, registry), []);
  assert.deepEqual(using(/(LinkedIn|WordPress|Payload|BYOK|CRISP Reviews|CRISP Growth)[^.;"`]{0,60}\b(is|are) (now )?(available|live|planned|in development)/, registry), []);
  assert.match(statusSentence("linkedin", "x"), /^LinkedIn publishing is .+\. X publishing is .+\.$/);
  assert.equal(new Set([...available, ...building, ...planned].map(({ id }) => id)).size, available.length + building.length + planned.length);
});

test("no page makes a claim we can’t support", () => {
  for (const claim of [/risk taken out/i, /CRISP can’t send work anywhere else/, /always (excludes?|rules? out|catches)/i, /won’t (invent|carry on past)/i, /free (plan|trial|tier)/i, /\b(Starter|Creator|Growth) plan\b/, /[£$€]\s?\d/, /pilot/i, /Crisp Desk/i, /unlimited (use|usage|posts)/i, /complete (marketing )?platform/i, /free forever/i])
    assert.deepEqual(using(claim), [], String(claim));
  assert.deepEqual(using(/Content Engine/, ["src/content/legal-context.ts", "src/content/routes.ts", "src/content/roadmap.ts"]).filter((path) => !/blog/.test(path)), []);
});

test("CRISP is sold as a finished product, not a waiting list", () => {
  for (const phrase of [/request access/i, /waitlist|waiting list/i, /early access/i, /\bbeta\b/i, /access (&|&amp;) plans/i, /by request/i, /active development/i])
    assert.deepEqual(using(phrase), [], String(phrase));
});

test("the site speaks to customers worldwide and describes one set of capabilities", () => {
  for (const phrase of [/\b(GCC|Gulf|Middle East)\b/, /Idea Engine/, /your stack/i, /loft conversion/i, /\b(six|seven|ten) (parts|capabilities|features)\b/i, /launch (offer|price)/i, /CrisP Digital in Dubai/])
    assert.deepEqual(using(phrase), [], String(phrase));
  for (const text of [llmsText(), llmsFullText()]) assert.match(text, /United States, the United Kingdom, Australia and the United Arab Emirates/);
  assert.ok(new Set(sectors.map(({ business }) => business)).size === sectors.length && sectors.every(({ business }) => !/renovation/i.test(business)));
});

test("every article has a source that can be followed, a card and working old links", () => {
  assert.equal(blogPosts.length, 10);
  for (const post of blogPosts) {
    assert.ok(post.sources?.length, `${post.slug} has no source`);
    const cited = post.blocks.flatMap((block) => block.type === "paragraph" && block.cite ? [block.cite] : []);
    assert.deepEqual([...new Set(cited)].sort(), post.sources.map((_, index) => index + 1), `${post.slug} cites each source`);
    for (const { url } of post.sources) assert.equal(new URL(url).protocol, "https:");
    assert.ok(statSync(join("public", articleCard(post.slug))).size > 10_000);
    const schema = postSchema(post);
    assert.equal(schema.datePublished, post.publishedAt);
    assert.equal(schema.author["@type"], "Organization");
  }
});

test("titles and descriptions are distinct", () => {
  const pages = [...blogPosts, ...compareLandingPages, ...featureLandingPages, ...useCaseLandingPages];
  for (const key of ["seoTitle", "description"] as const) assert.equal(new Set(pages.map((page) => page[key])).size, pages.length);
});

test("modification dates are real days, not in the future", () => {
  for (const { path, modified } of publicRoutes) {
    assert.match(modified, /^\d{4}-\d{2}-\d{2}$/, path);
    assert.ok(new Date(modified).getTime() <= Date.now() + 86_400_000, path);
  }
});

test("llms files follow the published format and stay public", () => {
  for (const text of [llmsText(), llmsFullText()]) {
    assert.match(text, /^# CRISP\n\n> .+\n\n/);
    assert.equal(text.match(/^# /gm)?.length, 1);
    assert.doesNotMatch(text, /vercel\.app|\/admin|\/login|editorial-preview|undefined/);
  }
  assert.match(llmsFullText(), /isn’t a copy of the website/);
});

test("structured data has only the public offer, and no ratings or invented people", () => {
  const all = JSON.stringify([softwareApplicationSchema(), articleSchema({ slug: "a", title: "A", image: "/a.jpg" })]);
  assert.doesNotMatch(all, /"(aggregateRating|review)"|"Person"/);
  // The only prices are the public launch offer’s. Any other amount fails, whatever it is.
  const amounts = [...all.matchAll(/US\$(\d+)|"price":"([\d.]+)"/g)].map(([, words, field]) => Number(words ?? field));
  for (const amount of amounts) assert.ok([29, 49].includes(amount), `${amount} isn’t a public price`);
});


test("public legal policy dates, anchors and launch terms agree", () => {
  const current = "Updated: 31 December 2026";
  for (const [key, page] of Object.entries(legalPagesByKey)) {
    assert.equal(page.updated, current);
    assert.equal(legalRoutes.find(({ path }) => path === page.path)?.modified, "2026-12-31");
    const anchors = page.sections.map(({ heading }) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    assert.equal(new Set(anchors).size, anchors.length);
    for (const section of page.sections) {
      if (section.table) assert.ok(section.table.rows.every(row => row.length === section.table?.headers.length));
      if (section.inlineLink) assert.ok(publicRoutes.some(({ path }) => path === section.inlineLink?.href));
    }
    assert.doesNotMatch(legalContext[key as keyof typeof legalContext], /No other wording changed/);
  }
  const terms = JSON.stringify(legalPagesByKey.terms);
  assert.match(terms, /There is no public free plan or free trial/);
  assert.match(terms, /continuously active/);
  assert.match(terms, /unused prepaid/);
  assert.match(terms, /does not retroactively change/);
  const cookies = JSON.stringify(legalPagesByKey.cookies);
  assert.match(cookies, /crisp_consent_v1/);
  assert.match(cookies, /cookie-consent/);
  assert.match(cookies, /separate device storage and controls/);
  const privacy = JSON.stringify(legalPagesByKey.privacy);
  assert.match(privacy, /Google API Services User Data Policy/);
  assert.match(privacy, /not blanket consent/);
});


test("versioned terms snapshots are fixed and current terms match the archive", () => {
  const expected = {
    "2026-12-31-v1": "aff75f0d2cd48200a5fa1af76d30939d20b49681eec88b4ff1c6b7907904b91b",
    "2026-12-31-v2": "00fa37ba78d23cd74450bfe98d8e358a91c765aea1f456b3f4c92bb92e088ba3",
  } as const;
  for (const [version, hash] of Object.entries(expected)) {
    const entry = findTermsVersion(version);
    assert.ok(entry);
    assert.equal(entry.sha256, hash);
    const data = readFileSync(join("src/content/legal-terms", version + ".json"));
    assert.equal(createHash("sha256").update(data).digest("hex"), hash);
    assert.deepEqual(JSON.parse(data.toString("utf8")), entry.page);
  }
  for (const version of Object.keys(TERMS_VERSIONS)) assert.ok(findTermsVersion(version));
  assert.equal(findTermsVersion("toString"), null);
  assert.equal(findTermsVersion("unknown"), null);
  assert.equal(CURRENT_TERMS_VERSION, "2026-12-31-v2");
  assert.equal(legalPagesByKey.terms, currentTerms.page);
  for (const page of Object.values(legalPagesByKey)) {
    const content = JSON.stringify(page);
    assert.match(content, /3637/);
    assert.match(content, /Sharjah Research Technology & Innovation Park/);
    assert.match(content, /Block B – B19-005/);
  }
});
