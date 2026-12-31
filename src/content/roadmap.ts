import { selling } from "../config/commercial";

/**
 * The capability registry: what CRISP can do today, what is being verified or built, and what is planned.
 * This is the only place a status is set. Every page, FAQ, llms file and schema reads from it, and
 * `npm run test:content` fails if a status is typed anywhere else.
 * Change a status here only when the Claims Register has the evidence.
 */
export type Stage = "Available" | "Final verification" | "In development" | "Planned";
export type CapabilityId =
  | "brand-brain" | "opportunities" | "research" | "campaigns" | "editorial" | "images" | "optimisation" | "mcp" | "inbox" | "meta"
  | "linkedin" | "payload" | "cms-publish" | "ai-funding" | "checkout"
  | "insights" | "competitors" | "scheduled" | "wordpress" | "x" | "byok" | "reviews" | "growth";
export type RoadmapItem = {
  id: CapabilityId; name: string; status: Stage; outcome: string; detail: string; href?: string;
  /** How it reads in a sentence: “LinkedIn publishing is in final verification.” */
  phrase: string; plural?: boolean;
};

/** The date a person last checked every status below. */
export const roadmapReviewed = "30 December 2026";

/**
 * The same words wherever Meta publishing is described. Facebook and Instagram are the plain promise.
 * Threads always comes with its condition, so it’s never missed or oversold.
 */
export const metaAccounts = "eligible Facebook and Instagram accounts";
export const threadsNote = "Threads depends on the permissions Meta allows for your account, so we confirm it with you first.";
export const metaScope = `For eligible Facebook Pages and Instagram business accounts you’ve connected. ${threadsNote}`;

const capabilities: readonly RoadmapItem[] = [
  { id: "brand-brain", name: "Brand Brain", phrase: "Brand Brain", status: "Available", outcome: "Stop explaining your business to every new tool.", detail: "Your services, customers, goals, voice and limits, confirmed by your team and shared with the rest of CRISP.", href: "/features/brand-profile" },
  { id: "opportunities", name: "Opportunity discovery", phrase: "opportunity discovery", status: "Available", outcome: "Know what to work on, and why.", detail: "Recommendations for new work and for pages you already have, with the evidence and confidence behind each one.", href: "/product#idea-engine" },
  { id: "research", name: "Research", phrase: "research", status: "Available", outcome: "See what a draft is based on.", detail: "Sources gathered around the questions a piece needs to answer, for your team to review.", href: "/product#content" },
  { id: "campaigns", name: "Campaign planning", phrase: "campaign planning", status: "Available", outcome: "Make each piece support the same goal.", detail: "Turn an opportunity into a plan of related work, with one reason behind all of it.", href: "/product#content" },
  { id: "optimisation", name: "Content creation and improvement", phrase: "content creation and improvement", status: "Available", outcome: "Get more from the pages you already have.", detail: "Articles, supporting posts and proposed changes to existing pages, including their search titles and descriptions.", href: "/product#content" },
  { id: "editorial", name: "Editorial review", phrase: "editorial review", status: "Available", outcome: "Be clear about which version was agreed.", detail: "Checks against your rules, then a person’s decision on a numbered revision.", href: "/features/content-queue" },
  { id: "images", name: "Visual concepts", phrase: "preparing visual concepts", status: "Available", outcome: "Know what a picture needs to show before anyone makes it.", detail: "Concepts and written prompts that suit the article. Making a finished image depends on the image service set up for your workspace and its limits, so we confirm that with you.", href: "/features/ai-image-prompts" },
  { id: "mcp", name: "Your own AI assistant, through MCP", phrase: "the MCP connection", status: "Available", outcome: "Put your own AI assistant to work on your business.", detail: "MCP is a standard way to connect a compatible assistant, such as Claude or ChatGPT. It works inside the permissions you grant. You don’t need one to use CRISP.", href: "/integrations#ai" },
  { id: "inbox", name: "Inbox", phrase: "the Inbox", status: "Available", outcome: "Find out where something stands by asking.", detail: "Answers drawn from your workspace’s own records. It’s read-only, and it isn’t a general AI chat.", href: "/product#inbox" },
  { id: "meta", name: "Publishing to Meta accounts", phrase: "publishing to eligible Meta accounts", status: "Available", outcome: "Get approved posts out without copying them across.", detail: metaScope, href: "/integrations#meta" },

  { id: "linkedin", name: "LinkedIn publishing", phrase: "LinkedIn publishing", status: "Final verification", outcome: "Send approved posts straight to LinkedIn.", detail: "It’s built. We’re repeating the live delivery test before we call it available. Until then, you post approved drafts yourself." },
  { id: "payload", name: "Payload CMS drafts", phrase: "draft delivery to Payload CMS", status: "Final verification", outcome: "Have approved work waiting in your CMS.", detail: "A draft arrives in Payload and CRISP reads it back to confirm what was saved. We’re still verifying the exact revision, edits made at the same time and the receipt." },
  { id: "cms-publish", name: "Controlled CMS publishing", phrase: "publishing from CRISP to a live website", status: "In development", outcome: "Take an approved draft live as a deliberate step.", detail: "This is separate from delivering a draft. It needs its own permission, its own approval and a confirmation from the CMS." },
  // These two follow the launch switch: the launch gate requires both to be verified first.
  { id: "ai-funding", name: "AI allowances and budgets", phrase: "self-managed AI allowances and budgets", plural: true, status: selling ? "Available" : "In development", outcome: "Know what the AI work will cost before it runs.", detail: "Clear limits on the work CRISP runs itself, so usage can’t drift past what you agreed." },
  { id: "checkout", name: "Buying a plan online", phrase: "buying a plan online", status: selling ? "Available" : "In development", outcome: "Choose a plan and set it up yourself.", detail: selling ? "Create an account, pay on a secure checkout and set up your workspace." : "Existing customers can already sign in. New customers ask for access, and we confirm the price and terms with them first." },

  { id: "insights", name: "CRISP Insights", phrase: "CRISP Insights", status: "Planned", outcome: "See what the work achieved.", detail: "Wider reporting that brings results back to the opportunity that prompted the work, so the next decision is better informed." },
  { id: "competitors", name: "Competitor monitoring", phrase: "competitor monitoring", status: "Planned", outcome: "Hear about a change while you can still respond.", detail: "Follow the competitors you name and see what changed, with a reason it might matter to you." },
  { id: "scheduled", name: "Scheduled intelligence", phrase: "scheduled intelligence", status: "Planned", outcome: "Have the looking done before you ask.", detail: "Run checks at set times, or when something happens, within limits you set. Each one still ends in a recommendation for a person." },
  { id: "wordpress", name: "WordPress and more CMS connections", phrase: "WordPress and other CMS connections", plural: true, status: "Planned", outcome: "Keep the website you already have.", detail: "Approved work delivered to WordPress first, then other systems such as Webflow. Each one is tested separately." },
  { id: "x", name: "X publishing", phrase: "X publishing", status: "Planned", outcome: "Add X when it’s worth what it costs.", detail: "X charges for access to its API. We’ll add publishing when that cost makes sense for customers." },
  { id: "byok", name: "Your own AI key and choice of model", phrase: "using your own AI key or choosing the model", status: "Planned", outcome: "Choose which AI does the work, and who bills you for it.", detail: "Use your own provider account, a service such as OpenRouter or a model you host for the work CRISP runs itself. It’s a priority for us. It’s different from connecting an assistant through MCP, so please don’t paste a provider key into a connection field." },
];

const at = (...stages: Stage[]) => capabilities.filter(({ status }) => stages.includes(status));
export const available = at("Available");
export const building = at("Final verification", "In development");
export const planned = at("Planned");

/**
 * What a customer buys: the available parts of CRISP Core. Optional modules are separate, and planned.
 * Paying online is how someone buys the platform, so it isn’t listed as part of it.
 */
export const core = available.filter(({ id }) => id !== "checkout");

/** Optional modules. Each will use the same Brand Brain, approvals, connections and usage limits as CRISP Core. */
export const modules = [
  {
    id: "reviews", name: "CRISP Reviews", phrase: "CRISP Reviews", status: "Planned",
    outcome: "Hear what customers keep telling you.",
    does: ["Read the review sources you authorise", "Find the issues that come up again and again", "Flag the reviews that need someone today", "Suggest replies, and send useful findings to the opportunities you already review"],
    limit: "It will start with a small number of authorised sources. Replying directly depends on what each platform allows. Where it can’t, you’d post the suggested reply yourself.",
  },
  {
    id: "growth", name: "CRISP Growth", phrase: "CRISP Growth", status: "Planned",
    outcome: "See where the next customers could come from.",
    does: ["Compare what competitors offer with what you do", "Follow changes in what people search for", "Look at how your own pages and posts perform", "Put what it finds in order, and coordinate the work you choose"],
    limit: "It will start with analysis you ask for. Scheduled checks come later, once they’ve proved useful and affordable. It won’t promise rankings, traffic or revenue.",
  },
] as const satisfies readonly { id: CapabilityId; name: string; phrase: string; status: Stage; outcome: string; does: readonly string[]; limit: string }[];

type Entry = { id: CapabilityId; name: string; phrase: string; plural?: boolean; status: Stage };
const everything: readonly Entry[] = [...capabilities, ...modules];

export function capability(id: CapabilityId): Entry {
  const found = everything.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown capability: ${id}`);
  return found;
}
export const stage = (id: CapabilityId) => capability(id).status;

const inWords: Record<Stage, string> = { Available: "available", "Final verification": "in final verification", "In development": "in development", Planned: "planned" };
const order: readonly Stage[] = ["Available", "Final verification", "In development", "Planned"];
const join = (parts: readonly string[]) => parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;

/** “in final verification”, for use inside a sentence. */
export const state = (id: CapabilityId) => inWords[stage(id)];

/** Whole sentences, grouped by status: “LinkedIn publishing is in final verification. X publishing is planned.” */
export function statusSentence(...ids: CapabilityId[]) {
  return order.flatMap((status) => {
    const items = ids.map(capability).filter((item) => item.status === status);
    if (!items.length) return [];
    const subject = join(items.map(({ phrase }) => phrase));
    return `${subject[0].toUpperCase()}${subject.slice(1)} ${items.length > 1 || items[0].plural ? "are" : "is"} ${inWords[status]}.`;
  }).join(" ");
}

export const statusMeaning: Record<Stage, string> = {
  Available: "You can use it now, within the limits shown.",
  "Final verification": "It’s built. We’re testing it live again before we call it available.",
  "In development": "We’re building it. You can’t use it yet.",
  Planned: "We intend to build it. It isn’t available, and we don’t give dates.",
};
