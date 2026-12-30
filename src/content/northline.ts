/**
 * The representative story: Northline Interiors, a fictional residential interiors and
 * renovation business of around 25 people. It is never presented as a customer.
 *
 * Until genuine application screenshots exist, each view is drawn as a labelled
 * illustration. To replace one, add its files to public/brand/product/northline and set
 * `capture`. Layout, captions, labels and highlights follow from that one change.
 * Exact capture instructions: docs/website/SCREENSHOT-CAPTURE-BRIEF.md
 */
export type ShotId = "brand" | "signals" | "opportunity" | "research" | "article" | "review" | "inbox" | "delivery";

export type ShotFile = { src: string; width: number; height: number };
/** Part of the wide image, in fractions of its size. Used to enlarge one detail. */
export type Region = readonly [x: number, y: number, width: number, height: number];
export type ShotCapture = {
  /** 1600×1000, 8:5. The only file a view must have. */
  wide: ShotFile;
  /** 960×1200, 4:5. Phones. Falls back to the wide file. */
  tall?: ShotFile;
  /** 1200×750, 8:5, one decision only. The Ascent. Falls back to the wide file. */
  detail?: ShotFile;
  /** Where each named part sits in the wide file, so it can be enlarged. */
  regions?: Record<string, Region>;
  /** CRISP release the screen was recorded on. */
  release: string;
  recordedOn: string;
  approvedBy: string;
};
/** Something worth pointing at. `id` matches a part of the illustration and a capture region. */
export type ShotPart = { id: string; label: string; note: string };
export type Shot = { title: string; alt: string; parts: readonly ShotPart[]; capture: ShotCapture | null };

const dir = "/brand/product/northline";
/** The file names a capture must use. `npm run test:ascent` checks any capture against them. */
export const shotFiles = (id: ShotId) => ({
  wide: { src: `${dir}/${id}-wide.webp`, width: 1600, height: 1000 },
  tall: { src: `${dir}/${id}-tall.webp`, width: 960, height: 1200 },
  detail: { src: `${dir}/${id}-detail.webp`, width: 1200, height: 750 },
}) satisfies Record<string, ShotFile>;

export const shots: Record<ShotId, Shot> = {
  brand: {
    title: "Brand Brain", capture: null,
    alt: "Brand Brain for Northline Interiors: services, services it doesn’t offer, customers, goal, voice and one firm rule about prices.",
    parts: [
      { id: "offer", label: "What it sells, and what it doesn’t", note: "Knowing that Northline doesn’t do loft conversions is as useful as knowing it does kitchens. It rules out work that would bring the wrong enquiries." },
      { id: "goal", label: "What it wants this quarter", note: "The goal gives every recommendation something to be judged against." },
      { id: "rule", label: "What it will never say", note: "One rule, written once. The article, the search listing and the social draft all start from it, and review looks for it again." },
    ],
  },
  signals: {
    title: "Idea Engine", capture: null,
    alt: "The Idea Engine compares three ideas for Northline Interiors: a kitchen budget guide, a clearer kitchen page and loft conversion questions, which are set aside.",
    parts: [
      { id: "gap", label: "A gap worth filling", note: "Kitchen customers need to settle a budget early. Northline’s site doesn’t help them do it, and Northline can." },
      { id: "improve", label: "A page worth improving", note: "Not every opportunity is a new article. Sometimes the page you already have is missing the answer." },
      { id: "aside", label: "A popular topic, set aside", note: "Loft conversions may well be searched for. Northline doesn’t offer them, so the traffic would be wasted." },
    ],
  },
  opportunity: {
    title: "Opportunity", capture: null,
    alt: "CRISP recommends a kitchen renovation budgeting guide to Northline Interiors, with its reasoning, evidence, confidence and next step.",
    parts: [
      { id: "why", label: "The reason", note: "Written in terms of the business, so you can agree or disagree with it." },
      { id: "evidence", label: "The evidence, and its limits", note: "You can see what was looked at. Here, demand is inferred and not measured, and the record says so." },
      { id: "decision", label: "The decision", note: "Pursue it, set it aside or come back to it later. A recommendation is only advice until somebody chooses." },
    ],
  },
  research: {
    title: "Research", capture: null,
    alt: "Research for the kitchen budgeting guide: two questions answered with sources, and one claim left out because no source supports it.",
    parts: [
      { id: "question", label: "Questions first", note: "Research starts from what the reader needs to know, which keeps the article on the subject." },
      { id: "source", label: "Sources you can reject", note: "In this example, Northline’s team looks through the sources and rejects any it doesn’t trust." },
      { id: "missing", label: "What couldn’t be supported", note: "The gap is reported, so a person can fill it or leave the claim out." },
    ],
  },
  article: {
    title: "Article and search details", capture: null,
    alt: "A kitchen budgeting article for Northline Interiors with its outline, search listing and a supporting social draft.",
    parts: [
      { id: "draft", label: "A draft in your voice", note: "Calm, practical and useful before it asks for anything." },
      { id: "search", label: "The search listing", note: "The title and description are prepared with the article, so they promise what the page delivers." },
      { id: "social", label: "One supporting post", note: "It makes a single point from the same research. Once approved, it can go to a connected Facebook Page." },
    ],
  },
  review: {
    title: "Editorial review", capture: null,
    alt: "Revision 2 of the kitchen budgeting guide, with the checks completed and a person’s decision still to make.",
    parts: [
      { id: "revision", label: "One exact revision", note: "Approval belongs to this numbered version. If the text is edited in CRISP, the new revision needs its own decision." },
      { id: "checks", label: "What was checked", note: "Voice, sources and your own rules, with a result for each." },
      { id: "flag", label: "What was taken out", note: "A claim about timescales had no source, so it was removed and the reviewer can see that it was." },
    ],
  },
  inbox: {
    title: "Inbox", capture: null,
    alt: "The Inbox answers two questions from Northline’s team: what is waiting for a decision, and why one piece is held up.",
    parts: [
      { id: "waiting", label: "What needs you", note: "Decisions only a person can make, with the work each one belongs to." },
      { id: "held", label: "Why something stopped", note: "The answer comes from the workspace’s records, so it matches what actually happened." },
    ],
  },
  delivery: {
    title: "Delivery record", capture: null,
    alt: "The delivery record for the kitchen budget plan: revision 2 approved, saved in the website system as a draft and not published, with the supporting Facebook post approved but not posted.",
    parts: [
      { id: "same", label: "The version that was approved", note: "Revision 2 was approved, and revision 2 is what the website system (CMS) confirms. The record shows both." },
      { id: "receipt", label: "The destination’s answer", note: "Work counts as delivered when the CMS confirms it has the draft, not when CRISP tries to send it." },
      { id: "post", label: "The rest of the plan", note: "The post that supports the guide is part of the same record, so nobody has to remember it." },
      { id: "next", label: "Whose turn it is", note: "Northline’s editor makes the guide live. CRISP doesn’t." },
    ],
  },
};

export const illustrationNote = "Illustrative example. Northline Interiors is a fictional business.";

export const northline = {
  brand: [
    ["offer", "Sells", "Kitchen, bathroom and whole-home renovation"],
    ["offer", "Doesn’t sell", "Loft conversions or extensions"],
    ["", "For", "Homeowners planning their first big project"],
    ["goal", "Goal", "More enquiries from people ready to plan"],
    ["", "Sounds like", "Calm and practical. Never pushy"],
    ["rule", "Never", "Quote a price before a survey"],
  ],
  signals: [
    { id: "gap", idea: "Help homeowners plan a kitchen budget", because: "Customers need it, the site doesn’t cover it and Northline sells it", verdict: "Look at this first" },
    { id: "improve", idea: "Explain the process on the kitchen page", because: "The page shows finished work and never says what happens next", verdict: "Worth improving" },
    { id: "aside", idea: "Answer loft conversion questions", because: "A popular subject, for a service Northline doesn’t offer", verdict: "Set aside" },
  ],
  opportunity: {
    title: "Help homeowners plan a kitchen renovation budget",
    why: "Budget is one of the first things kitchen customers need to settle, and Northline’s site doesn’t help them with it yet.",
    evidence: "Northline’s kitchen page and two competitor guides reviewed. Demand is inferred, not measured.",
    next: "Plan a guide, a clearer kitchen page and one post",
  },
  research: [
    ["question", "What changes the cost of a kitchen most?", "Layout changes and moving services", "2 sources accepted"],
    ["source", "What should a homeowner prepare before a survey?", "Measurements, photographs and a list of what stays", "1 source accepted"],
    ["missing", "How long does a typical kitchen take?", "No reliable source found", "Left out"],
  ],
  article: {
    title: "How to plan a kitchen renovation budget",
    opening: "Start with what you want to keep. If the layout works, leave the plumbing where it is and spend on the parts you touch every day.",
    outline: ["Decide what stays", "What moves the price", "What to ask before a survey"],
    search: ["Kitchen Renovation Budget Guide | Northline Interiors", "Plan your kitchen budget in the right order, from what stays to what to ask before a survey."],
    social: "Planning a new kitchen? List what stays before you choose what’s new.",
  },
  review: {
    checks: [
      ["checks", "Matches the brand voice", "Passed"],
      ["checks", "Sources attached to factual claims", "Passed"],
      ["checks", "No prices before a survey", "Passed"],
      ["flag", "“Most kitchens take six weeks”", "Removed: no source"],
    ],
  },
  inbox: [
    ["waiting", "What’s waiting for me?", "One decision. Revision 2 of the kitchen budgeting guide has passed its checks and needs your approval."],
    ["held", "Why is the bathroom page held up?", "Your editor asked for a correction to the guarantee wording on Tuesday. It hasn’t been made yet."],
  ],
  delivery: [
    ["same", "Approved", "Revision 2, by Northline’s editor"],
    ["receipt", "Draft sent", "Revision 2, saved in the website system"],
    ["post", "Facebook post", "Approved, not posted yet"],
    ["next", "Published", "Nothing yet. That’s the editor’s decision"],
  ],
} as const;

export type StepId = "understand" | "discover" | "decide" | "execute" | "verify";
export type Moment = { shot: ShotId; title: string; body: string };
export type JourneyStep = {
  id: StepId; name: string; place: string;
  /** What the business gains. Read on its own in the Ascent. */
  outcome: string;
  /** What happens, in one or two sentences. */
  payoff: string;
  shot: ShotId;
  crisp: string;
  person: string;
  /** The Demo page tells the longer version, one view at a time. */
  moments: readonly Moment[];
};

export const journeySteps: readonly JourneyStep[] = [
  {
    id: "understand", name: "Understand", place: "Valley", shot: "brand",
    outcome: "Stop explaining your business from scratch.",
    payoff: "Brand Brain keeps your services, customers, goals and rules in one place, so each piece of work starts with what’s true.",
    crisp: "Organises what your business sells, who it serves, how it sounds and what it won’t say.",
    person: "Confirms what’s true, sets the goal and writes the rules.",
    moments: [
      { shot: "brand", title: "CRISP learns the business", body: "Northline renovates kitchens, bathrooms and whole homes. Its customers are often planning their first big project and nervous about cost. The team puts this in Brand Brain once, along with a goal for the quarter and a rule: never quote a price before a survey." },
    ],
  },
  {
    id: "discover", name: "Discover", place: "Foothills", shot: "signals",
    outcome: "Find the work that would bring in the right customers.",
    payoff: "CRISP compares what customers need with what you offer and what you’ve published. It’s designed to set aside subjects that don’t lead to something you sell.",
    crisp: "Looks for gaps between what customers ask, what you offer and what you’ve already published.",
    person: "Adds what the team hears from customers that no tool could know.",
    moments: [
      { shot: "signals", title: "Three ideas, and only one is first", body: "The Idea Engine finds a missing budget guide and a kitchen page that never explains the process. It also finds a popular topic, loft conversions, and sets it aside. More visitors wouldn’t help if Northline had to turn them away." },
    ],
  },
  {
    id: "decide", name: "Decide", place: "Ridge", shot: "opportunity",
    outcome: "Choose with the reasons in front of you.",
    payoff: "Each recommendation states why it matters, what it’s based on and how confident CRISP is. Then someone on your team says yes, no or not now.",
    crisp: "Recommends what to do next, with its evidence, confidence and the action it suggests.",
    person: "Decides what to pursue, and can say no or not now.",
    moments: [
      { shot: "opportunity", title: "A recommendation you can question", body: "CRISP recommends the budget guide first because it answers an early question and leads to a service Northline wants to sell. Confidence is medium, since demand has been inferred from what was reviewed. Northline’s owner recognises the question from customer calls, and says yes. One decision, and the plan follows from it: the guide, a clearer kitchen page and a post." },
    ],
  },
  {
    id: "execute", name: "Execute", place: "Saddle", shot: "article",
    outcome: "Turn one decision into coordinated work.",
    payoff: "CRISP plans the guide, the page and the post that support the goal, prepares each one and runs the checks. Your reviewer approves a numbered version.",
    crisp: "Plans the related work, coordinates research, drafting and checks, and stops when a person is needed.",
    person: "Checks the sources, edits the draft and approves a numbered revision.",
    moments: [
      { shot: "research", title: "Research comes before writing", body: "The guide needs to explain what changes the cost of a kitchen. CRISP gathers sources and the team accepts the ones it trusts. There’s no reliable source for how long a kitchen takes, so that claim stays out." },
      { shot: "article", title: "One decision, coordinated across the plan", body: "The accepted research shapes the guide, its search listing and the Facebook post that will support it. All of them start from the same record, including the rule about prices, and the reviewer checks that it held." },
      { shot: "review", title: "A reviewer sees what matters", body: "The checks have already run when Northline’s editor opens the piece. The editor reads revision 2, sees what was removed and why, and approves it. If someone edits it in CRISP afterwards, the new revision needs its own approval." },
      { shot: "inbox", title: "Nobody has to chase", body: "While this is going on, anyone can ask the Inbox what’s waiting or why something has stopped. The owner asks the same thing from their own AI assistant, connected with permission to read. Both answer from the same records." },
    ],
  },
  {
    id: "verify", name: "Verify", place: "Summit", shot: "delivery",
    outcome: "Know what actually happened.",
    payoff: "CRISP hands approved work to the tools you’ve connected and records what each one confirms. Anyone can ask where it stands.",
    crisp: "Delivers approved work to the tools you’ve authorised and records what each one confirms.",
    person: "Decides when the website changes, and uses what was learned next time.",
    moments: [
      { shot: "delivery", title: "A record of what happened, not what was meant to", body: "The approved guide is handed to Northline’s CMS as a draft, and the CMS confirms it. The Facebook post is approved and ready to follow. The live site hasn’t changed, because that’s a separate decision for Northline’s editor. Everyone can see what’s done and what isn’t." },
    ],
  },
];
