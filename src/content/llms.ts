import { sales, selling } from "@/config/commercial";
import { foundingTerms, offerWords, subscriptionTerms } from "@/config/offer";
import { site } from "@/config/site";
import { folian } from "./folian";
import { building, core, modules, planned, roadmapReviewed, statusSentence, type RoadmapItem } from "./roadmap";
import { blogRoutes, compareRoutes, coreRoutes, featureRoutes, guideRoutes, legalRoutes, useCaseRoutes, type PublicRoute } from "./routes";

/**
 * /llms.txt and /llms-full.txt, in the format described at llmstxt.org. Both are written from the
 * route and capability registries, so they can’t disagree with the site. Google Search doesn’t use
 * these files. They’re for assistants that choose to read them.
 */
const intro = `# ${site.name}

> AI marketing software for businesses that want to grow. CRISP finds marketing opportunities for a business, researches them and prepares website content and social posts for its approval. It works with the tools and AI assistants the business already uses. People make the decisions.

${site.tagline} CRISP doesn’t replace a CMS, marketing tools or an AI assistant, and it isn’t an article-writing tool. It’s made for established small and medium-sized businesses and lean marketing teams, then consultants and agencies. Customers can be anywhere. The first markets are the United States, the United Kingdom, Australia and the United Arab Emirates. It was previously called ${site.legacyName}. It isn’t related to Crisp, the customer messaging service. CRISP is created and developed by ${site.creator} and operated by ${site.legalName}, a UAE Free Zone Establishment licensed by ${site.licensingAuthority} (licence ${site.licenceNumber}). Registered address: ${site.registeredAddress}.

CRISP Core is a commercial product that’s available now. CRISP Reviews and CRISP Growth are optional modules that would build on it. ${statusSentence("reviews", "growth")} ${sales.buying} Existing customers can sign in.`;

const links = (heading: string, routes: readonly PublicRoute[]) =>
  `## ${heading}\n\n${routes.map(({ path, label, summary }) => `- [${label}](${site.url}${path || "/"}): ${summary}`).join("\n")}`;

const pages = [
  links("Product", [...coreRoutes, ...featureRoutes]),
  links("Solutions", useCaseRoutes),
  links("Comparisons and guides", [...compareRoutes, ...guideRoutes]),
  links("Insights", blogRoutes),
  links("Legal", legalRoutes),
];

const names = (items: readonly { name: string; status: string }[]) => items.map(({ name, status }) => `${name} (${status.toLowerCase()})`).join("; ");

export function llmsText() {
  return [
    intro,
    `Status, last checked ${roadmapReviewed}. Available: ${core.map(({ name }) => name).join("; ")}. Not available yet: ${names([...building, ...modules, ...planned])}. The [roadmap](${site.url}/roadmap) is the current record.`,
    ...pages,
  ].join("\n\n") + "\n";
}

const describe = (items: readonly RoadmapItem[]) => items.map(({ name, status, outcome, detail }) => `- **${name}** (${status}): ${outcome} ${detail}`).join("\n");

export function llmsFullText() {
  return [
    intro,
    "This is a longer summary of the product. It isn’t a copy of the website. The full articles and pages are at the links below.",
    `## How CRISP works

1. Understand: Brand Brain holds what the business sells, who it serves, its goals, its voice and its limits.
2. Identify: CRISP recommends new work and improvements to existing pages, with evidence and a confidence level.
3. Decide: a person chooses what to pursue.
4. Prepare: CRISP gathers research, plans related work, prepares drafts and runs checks. The decisions that need a person depend on the workflow. Publishing always needs its own permission.
5. Verify: CRISP records what each connected system confirms. A confirmation of delivery isn’t evidence of traffic, enquiries or sales.`,
    `## CRISP Core: what’s available\n\nLast checked ${roadmapReviewed}.\n\n${describe(core)}`,
    `## In verification or development\n\n${describe(building)}`,
    `## Planned, not available\n\n${modules.map(({ name, status, outcome, limit }) => `- **${name}** (${status} optional module): ${outcome} ${limit}`).join("\n")}\n${describe(planned)}`,
    `## AI assistants and who pays

- A supported assistant, such as Claude or ChatGPT, can connect to a CRISP workspace through a permission-scoped MCP connection that the customer authorises. Whether it can connect depends on the assistant’s provider, product and plan.
- Connecting an assistant doesn’t give it permission to approve or publish.
- Conversations in the customer’s assistant use the customer’s own plan. They don’t pay for work that CRISP runs itself, which is paid for separately. ${sales.managedAi}
- ${statusSentence("byok")}`,
    `## Limits worth knowing

- Checks and sources reduce mistakes. They don’t guarantee accuracy, and a person who knows the subject still needs to read the work.
- The Inbox answers from workspace records. It’s read-only and isn’t a general AI chat.
- ${statusSentence("payload", "cms-publish", "linkedin")}
- Product screens on the site are CRISP’s own, shown with demo data for Northline Interiors, a fictional business. Nothing on the site describes a customer’s results.`,
    `## A real example, from our own business\n\nFolian (${folian.url}) is writing software for authors, made by the same people as CRISP. It isn’t an independent customer.\n\n${folian.story.map(([term, text]) => `- ${term}: ${text}`).join("\n")}\n- The article: ${folian.article.url}\n\n${folian.limit}`,
    ...(selling ? [] : [`## The founding offer, in detail\n\n${offerWords().sentence} ${offerWords().keep}\n\n${[...foundingTerms, ...subscriptionTerms].map(([term, text]) => `- ${term}: ${text}`).join("\n")}`]),
    ...pages,
  ].join("\n\n") + "\n";
}
