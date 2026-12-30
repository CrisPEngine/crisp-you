/**
 * The demo story: Northline Interiors, a fictional home renovation business of around 25 people in the
 * United States. It is never presented as a customer.
 *
 * Every view is a screen from the released CRISP application, showing demo records and connected to
 * nothing. To replace one, record it again and update its files, `release` and `recordedOn` together.
 */
export type ShotId = "brand" | "rules" | "signals" | "opportunity" | "research" | "article" | "seo" | "review" | "inbox" | "delivery";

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
/** Something worth pointing at. `id` matches a region of the capture. */
export type ShotPart = { id: string; label: string; note: string };
export type Shot = { title: string; alt: string; parts: readonly ShotPart[]; capture: ShotCapture };

const dir = "/brand/product/northline";
/** The file names a capture must use. `npm run test:ascent` checks any capture against them. */
export const shotFiles = (id: ShotId) => ({
  wide: { src: `${dir}/${id}-wide.webp`, width: 1600, height: 1000 },
  tall: { src: `${dir}/${id}-tall.webp`, width: 960, height: 1200 },
  detail: { src: `${dir}/${id}-detail.webp`, width: 1200, height: 750 },
}) satisfies Record<string, ShotFile>;

/** Pull request 226 of the CRISP application, the release that was live on the day of recording. */
const recorded = (id: ShotId, regions: Record<string, Region>): ShotCapture => ({
  ...shotFiles(id), regions, release: "3f78a67", recordedOn: "2026-12-30", approvedBy: "Founder brief of 30 December 2026",
});

export const shots: Record<ShotId, Shot> = {
  brand: {
    title: "Brand Brain",
    alt: "CRISP’s Brand Brain for Northline Interiors, listing kitchen, bathroom and whole-home renovation as services and room additions as not offered.",
    parts: [
      { id: "offer", label: "What it sells, and what it doesn’t", note: "Knowing that Northline doesn’t build room additions is as useful as knowing it does kitchens. It helps rule out work that would bring the wrong enquiries." },
      { id: "areas", label: "The rest of the record", note: "Customers, voice, limits and claims each have their own place. Your team fills them in once and keeps them current." },
    ],
    capture: recorded("brand", { offer: [0.124, 0.688, 0.843, 0.24], areas: [0.896, 0.43, 0.104, 0.12] }),
  },
  rules: {
    title: "Brand rules",
    alt: "The guardrails in Brand Brain: a phrase to use, words to avoid and two firm rules about prices and timescales.",
    parts: [
      { id: "avoid", label: "Words that don’t sound like you", note: "Northline’s team can’t stand “dream home”, so it’s written down once." },
      { id: "never", label: "What it will never say", note: "No prices before a survey, and no timescales without a source. Drafts start from these rules, and review checks against them." },
    ],
    capture: recorded("rules", { avoid: [0.124, 0.43, 0.843, 0.24], never: [0.124, 0.704, 0.843, 0.24] }),
  },
  signals: {
    title: "Opportunities",
    alt: "CRISP’s list of four opportunities for Northline Interiors with their source, evidence, score, confidence and suggested action.",
    parts: [
      { id: "gap", label: "A gap worth filling", note: "Homeowners need to settle a budget early, and Northline’s site doesn’t help them do it. The list says this demand is inferred." },
      { id: "improve", label: "A page worth improving", note: "The next one isn’t a new article. It’s an improvement to something Northline already has, based on observed searches." },
      { id: "aside", label: "A topic to turn down", note: "Room additions may well be searched for. Northline doesn’t build them, so CRISP suggests rejecting the idea." },
    ],
    capture: recorded("signals", { gap: [0.067, 0.386, 0.93, 0.173], improve: [0.067, 0.525, 0.93, 0.173], aside: [0.067, 0.802, 0.93, 0.172] }),
  },
  opportunity: {
    title: "A recommendation",
    alt: "CRISP’s recommendation of a kitchen budget guide, with the customer problem, overlap check, evidence and buttons to approve, reject or defer it.",
    parts: [
      { id: "why", label: "The reason", note: "Written in terms of the customer’s problem, so you can agree or disagree with it." },
      { id: "evidence", label: "What it’s based on", note: "You can see which page was looked at and what it was missing." },
      { id: "decision", label: "The decision", note: "Approve it, reject it, defer it or ask for more research. It’s only advice until somebody chooses." },
    ],
    capture: recorded("opportunity", { why: [0.114, 0.186, 0.191, 0.082], evidence: [0.114, 0.506, 0.309, 0.082], decision: [0.408, 0.696, 0.212, 0.124] }),
  },
  research: {
    title: "Research",
    alt: "CRISP’s research for the kitchen guide: two questions, sourced findings, a follow-up question and one gap where no reliable source was found.",
    parts: [
      { id: "question", label: "Questions first", note: "Research starts from what the reader needs to know, which keeps the article on the subject." },
      { id: "source", label: "Findings you can remove", note: "Each finding names its source. Northline’s team can edit it, or remove one it doesn’t trust." },
      { id: "missing", label: "What couldn’t be supported", note: "There’s no reliable source for how long a kitchen takes, so the gap is reported and the claim stays out." },
    ],
    capture: recorded("research", { question: [0.113, 0.186, 0.855, 0.063], source: [0.096, 0.479, 0.873, 0.063], missing: [0.096, 0.874, 0.873, 0.063] }),
  },
  article: {
    title: "The draft",
    alt: "The draft article in CRISP, How to plan a kitchen renovation budget, with sections on what stays, what moves the price and questions for the survey.",
    parts: [
      { id: "draft", label: "A draft in your voice", note: "Calm, practical and useful before it asks for anything." },
      { id: "expert", label: "The research, put to work", note: "The finding about water, gas and power is now advice a homeowner can use, with no price attached." },
    ],
    capture: recorded("article", { draft: [0.11, 0.139, 0.842, 0.135], expert: [0.11, 0.679, 0.778, 0.135] }),
  },
  seo: {
    title: "Search details",
    alt: "The search title, page address, meta description and excerpt that CRISP prepared for the kitchen budget guide, each open to editing.",
    parts: [
      { id: "title", label: "The title people see in search", note: "It’s prepared with the article, so it promises what the page delivers." },
      { id: "description", label: "The description beneath it", note: "You can edit it before anything leaves CRISP." },
    ],
    capture: recorded("seo", { title: [0.101, 0.246, 0.448, 0.11], description: [0.101, 0.37, 0.878, 0.171] }),
  },
  review: {
    title: "Editorial review",
    alt: "CRISP’s editorial review of revision 2, with the completed check, what to preserve and one suggested improvement waiting for a decision.",
    parts: [
      { id: "checks", label: "What was checked", note: "The check belongs to revision 2. If the text changes, the new revision needs checking and approving again." },
      { id: "kept", label: "What’s already right", note: "Good review also says what to leave alone." },
      { id: "decision", label: "A person decides", note: "Approve the suggested edit, defer it or say why it doesn’t apply. CRISP waits for the answer." },
    ],
    capture: recorded("review", { checks: [0.168, 0.151, 0.733, 0.068], kept: [0.168, 0.265, 0.733, 0.098], decision: [0.185, 0.795, 0.215, 0.095] }),
  },
  inbox: {
    title: "Inbox",
    alt: "The CRISP Inbox, with two items in the queue and the assistant explaining why the bathroom warranty article is held up.",
    parts: [
      { id: "waiting", label: "What needs you", note: "The kitchen guide is waiting for approval. A second article needs attention." },
      { id: "held", label: "Why something stopped", note: "The warranty wording needs a source. The answer comes from the workspace’s records, and asking doesn’t approve anything." },
    ],
    capture: recorded("inbox", { waiting: [0.09, 0.47, 0.263, 0.206], held: [0.393, 0.755, 0.561, 0.132] }),
  },
  delivery: {
    title: "Delivery record",
    alt: "CRISP’s publishing screen for the kitchen guide: the CMS draft was received, the draft is approved and the live page is not published.",
    parts: [
      { id: "receipt", label: "The website system’s answer", note: "The draft counts as sent when the website system (CMS) confirms it, not when CRISP tries." },
      { id: "state", label: "Three separate facts", note: "Draft approved. Draft sent. Live page not published. The record never blurs them." },
      { id: "next", label: "Going live is its own step", note: "A person decides when the page goes live. Doing that from CRISP is still being built, so for now you publish in your website system." },
    ],
    capture: recorded("delivery", { receipt: [0.111, 0.327, 0.844, 0.065], state: [0.099, 0.679, 0.869, 0.065], next: [0.385, 0.85, 0.192, 0.092] }),
  },
};

export const demoNote = "CRISP product screens shown with demo business data.";

export type StepId = "understand" | "discover" | "decide" | "execute" | "verify";
export type Moment = { shot: ShotId; title: string; body: string; /** One press away on phones. */ aside?: true };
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
    payoff: "Brand Brain keeps your services, customers and rules in one place, so each piece of work starts with what’s true.",
    crisp: "Organises what your business sells, who it serves, how it sounds and what it won’t say.",
    person: "Confirms what’s true and writes the rules.",
    moments: [
      { shot: "brand", title: "CRISP learns the business", body: "Northline renovates kitchens, bathrooms and whole homes. Customers are often planning their first big project and are nervous about cost. The team records what it does, and what it doesn’t, once." },
      { shot: "rules", title: "The rules go in once too", body: "Never quote a price before a survey. Never state a timescale without a source. These two rules shape everything that follows.", aside: true },
    ],
  },
  {
    id: "discover", name: "Discover", place: "Foothills", shot: "signals",
    outcome: "Find the work that would bring in the right customers.",
    payoff: "CRISP compares what customers need with what you offer and what you’ve published. It puts the ideas in order and shows what each one is based on.",
    crisp: "Looks for gaps between what customers ask, what you offer and what you’ve already published.",
    person: "Adds what the team hears from customers that no tool could know.",
    moments: [
      { shot: "signals", title: "Four ideas, in order", body: "Homeowners can’t find help with a budget, so a guide comes first. An existing page needs a better answer. Room additions are at the bottom, because more visitors wouldn’t help if Northline had to turn them away." },
    ],
  },
  {
    id: "decide", name: "Decide", place: "Ridge", shot: "opportunity",
    outcome: "Choose with the reasons in front of you.",
    payoff: "Each recommendation states the customer’s problem and what CRISP looked at. Then someone on your team says yes, no or not now.",
    crisp: "Recommends what to do next, with its evidence, confidence and the action it suggests.",
    person: "Decides what to pursue, and can say no or not now.",
    moments: [
      { shot: "opportunity", title: "A recommendation you can question", body: "The Kitchens page shows finished work and says nothing about cost. Northline’s owner knows the question from customer calls and approves the guide." },
    ],
  },
  {
    id: "execute", name: "Prepare", place: "Saddle", shot: "article",
    outcome: "Get the work prepared, not just suggested.",
    payoff: "CRISP researches the subject, writes the draft and its search details, and checks the result. Your reviewer approves one exact version.",
    crisp: "Gathers research, prepares the draft and search details, runs the checks and stops when a person is needed.",
    person: "Checks the sources, edits the draft and approves a numbered revision.",
    moments: [
      { shot: "research", title: "Research comes before writing", body: "The guide needs to explain what changes the cost of a kitchen. CRISP gathers findings with their sources, and the team removes one it doesn’t trust.", aside: true },
      { shot: "article", title: "The guide, ready to read", body: "The approved research becomes a short, practical article. It explains what moves the price without quoting one, as Northline’s rule asks." },
      { shot: "seo", title: "And how it appears in search", body: "The title and description are prepared with the article. The team can edit both.", aside: true },
      { shot: "review", title: "A reviewer sees what matters", body: "The check has already run when Northline’s editor opens the piece. The editor deals with the suggestion, reads the result and approves that version." },
      { shot: "inbox", title: "Nobody has to chase", body: "Anyone on the team can ask what’s waiting, or why something has stopped. The Inbox answers from the records.", aside: true },
    ],
  },
  {
    id: "verify", name: "Verify", place: "Summit", shot: "delivery",
    outcome: "Know what actually happened.",
    payoff: "CRISP records what was approved, what was sent and what the other system confirmed. A draft is never described as published.",
    crisp: "Sends approved work where you’ve authorised and records what each system confirms.",
    person: "Decides when the website changes, and uses what was learned next time.",
    moments: [
      { shot: "delivery", title: "Approved, sent and published are three different things", body: "In this demo, the approved guide has reached Northline’s website system as a draft. The live page hasn’t changed, because that’s a separate decision for Northline’s editor." },
    ],
  },
];
