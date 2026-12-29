/**
 * What CRISP can do today, what is being built and what is planned.
 * This is the only place a capability's status is set. Roadmap, Integrations, Access & plans
 * and the homepage diagram all read from it. Change a status here only when the Claims Register agrees.
 */
export type Stage = "Available" | "Final checks" | "In development" | "Planned";
export type RoadmapItem = { id: string; name: string; status: Stage; outcome: string; detail: string; href?: string };

/** The date a person last checked every status below. */
export const roadmapReviewed = "30 December 2026";

export const available: readonly RoadmapItem[] = [
  { id: "brand-brain", name: "Brand Brain", status: "Available", outcome: "Stop explaining your business to every new tool.", detail: "Your services, customers, goals, voice and limits, confirmed by your team and used by everything else in CRISP.", href: "/features/brand-profile" },
  { id: "opportunities", name: "Opportunity discovery", status: "Available", outcome: "Know what to work on, and why.", detail: "Recommendations judged against what you sell, with their evidence and confidence shown.", href: "/product#idea-engine" },
  { id: "research", name: "Research", status: "Available", outcome: "Decide from sources you’ve seen.", detail: "Your team accepts or rejects each source before any work relies on it.", href: "/product#content" },
  { id: "campaigns", name: "Campaign planning", status: "Available", outcome: "Make each piece support the same goal.", detail: "Turn an opportunity into a plan of related work, with one reason behind all of it.", href: "/product#content" },
  { id: "editorial", name: "Editorial workflows", status: "Available", outcome: "Be sure which version was agreed.", detail: "Drafts, checks and approval of one exact revision by a person on your team.", href: "/features/content-queue" },
  { id: "mcp", name: "Authorised MCP tools", status: "Available", outcome: "Put your own AI assistant to work on your business.", detail: "A supported assistant can work with your CRISP workspace, inside the permissions you grant.", href: "/integrations#ai" },
  { id: "inbox", name: "Inbox", status: "Available", outcome: "Find out where something stands by asking.", detail: "Answers from your workspace’s own records. The Inbox can’t write, approve or publish.", href: "/product#inbox" },
  { id: "meta", name: "Facebook and Instagram publishing", status: "Available", outcome: "Get approved posts out without copying them across.", detail: "For eligible Facebook Pages and Instagram business accounts that you’ve connected.", href: "/integrations#systems" },
];

export const building: readonly RoadmapItem[] = [
  { id: "linkedin", name: "LinkedIn publishing", status: "Final checks", outcome: "Send approved posts straight to LinkedIn.", detail: "It’s built. We’re repeating the live delivery test before we call it available. Until then, you post approved drafts yourself." },
  { id: "payload", name: "Payload CMS drafts", status: "Final checks", outcome: "Have approved work waiting in your CMS.", detail: "An approved revision arrives in Payload as a draft, and the CMS confirms it. We’re verifying the whole path again before we call it available." },
  { id: "cms-publish", name: "Controlled CMS publishing", status: "In development", outcome: "Take an approved draft live as a deliberate step.", detail: "This is separate from delivering a draft. It needs its own permission, its own approval and a confirmation from the CMS." },
];

export const planned: readonly RoadmapItem[] = [
  { id: "insights", name: "CRISP Insights", status: "Planned", outcome: "See what the work achieved.", detail: "Wider reporting that brings results back to the opportunity that prompted the work, so the next decision is better informed." },
  { id: "competitors", name: "Competitor monitoring", status: "Planned", outcome: "Hear about a change while you can still respond.", detail: "Follow the competitors you name and see what changed, with a reason it might matter to you." },
  { id: "scheduled", name: "Scheduled intelligence", status: "Planned", outcome: "Have the looking done before you ask.", detail: "Run checks at set times, or when something happens. Each one still ends in a recommendation for a person." },
  { id: "wordpress", name: "WordPress and more CMS connections", status: "Planned", outcome: "Keep the website you already have.", detail: "Approved work delivered to WordPress first, then other systems such as Webflow. Each one is tested separately." },
  { id: "x", name: "X publishing", status: "Planned", outcome: "Add X when it’s worth what it costs.", detail: "X charges for access to its API. We’ll add publishing when that cost makes sense for customers." },
  { id: "byok", name: "Bring your own AI key", status: "Planned", outcome: "Choose who bills you for AI.", detail: "Use your own provider key for the work CRISP runs itself. This is different from connecting an assistant through MCP." },
];

/** Two larger products, described in the order they would arrive. */
export const modules = [
  {
    id: "reviews", name: "CRISP Reviews", status: "Planned",
    outcome: "Hear what customers keep telling you.",
    does: ["Reads the review sources you authorise", "Finds the issues that come up again and again", "Flags the reviews that need someone today", "Prepares replies, and ideas for content that answers the problem"],
    limit: "Replying directly depends on each review platform allowing it. Where it doesn’t, you’d post the prepared reply yourself.",
  },
  {
    id: "growth", name: "CRISP Growth", status: "Planned",
    outcome: "See where the next customers could come from.",
    does: ["Compares what competitors offer with what you do", "Follows changes in what people search for", "Looks at how your own pages and posts perform", "Turns what it finds into opportunities, with reasons"],
    limit: "It will recommend where to concentrate. It won’t promise rankings, traffic or revenue.",
  },
] as const;

export const statusMeaning: Record<Stage, string> = {
  Available: "You can use it now, within the limits shown.",
  "Final checks": "It’s built. We’re testing it live again before we call it available.",
  "In development": "We’re building it. You can’t use it yet.",
  Planned: "We intend to build it. It isn’t available, and we don’t give dates.",
};
