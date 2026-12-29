/**
 * The representative customer story: Northline Interiors, a fictional residential
 * interiors and renovation business of around 25 people.
 *
 * Until genuine application screenshots exist, each shot is drawn as a labelled
 * illustration. To replace one, add the files named here to public/brand/product/northline
 * and set `capture`. Layout, captions and labels follow from that one change.
 * Exact capture instructions: docs/website/SCREENSHOT-CAPTURE-BRIEF.md
 */
export type ShotId = "brand" | "opportunity" | "article" | "review" | "inbox";

export type ShotFile = { src: string; width: number; height: number };
export type ShotCapture = {
  /** 1600×1000, 8:5. Product, demo and hero. */
  wide: ShotFile;
  /** 960×1200, 4:5. Phones. */
  tall: ShotFile;
  /** 1200×750, 8:5, one decision only. The Ascent. */
  detail: ShotFile;
  /** CRISP release the screen was recorded on. */
  release: string;
  recordedOn: string;
  approvedBy: string;
};
export type Shot = { title: string; alt: string; capture: ShotCapture | null };

const dir = "/brand/product/northline";
/** The file names a capture must use. `npm run test:ascent` checks any capture against them. */
export const shotFiles = (id: ShotId) => ({
  wide: { src: `${dir}/${id}-wide.webp`, width: 1600, height: 1000 },
  tall: { src: `${dir}/${id}-tall.webp`, width: 960, height: 1200 },
  detail: { src: `${dir}/${id}-detail.webp`, width: 1200, height: 750 },
}) satisfies Record<string, ShotFile>;

export const shots: Record<ShotId, Shot> = {
  brand: { title: "Brand Brain", alt: "Brand Brain for Northline Interiors: services, audience, voice, goal and one firm rule about prices.", capture: null },
  opportunity: { title: "Opportunities", alt: "CRISP recommends a kitchen renovation budgeting guide to Northline Interiors, with its reasoning, evidence, confidence and next step.", capture: null },
  article: { title: "Article and search details", alt: "A kitchen budgeting article for Northline Interiors with its outline, search listing and a supporting social draft.", capture: null },
  review: { title: "Editorial review", alt: "Revision 2 of the kitchen budgeting guide, with the checks completed and a person’s decision still to make.", capture: null },
  inbox: { title: "Inbox", alt: "The Inbox answers a question about what happened to the kitchen budgeting guide.", capture: null },
};

export const illustrationNote = "Illustrative example. Northline Interiors is a fictional business.";

export const northline = {
  brand: [
    ["Sells", "Kitchen, bathroom and whole-home renovation"],
    ["For", "Homeowners planning their first big project"],
    ["Goal", "More enquiries from people ready to plan"],
    ["Sounds like", "Calm and practical. Never pushy"],
    ["Always", "No prices before a survey"],
  ],
  opportunity: {
    title: "Help homeowners plan a kitchen renovation budget",
    why: "Budget is one of the first things kitchen customers need to settle, and Northline’s site doesn’t help them with it yet.",
    evidence: "Northline’s kitchen page and two competitor guides reviewed. Demand is inferred, not measured.",
    next: "Publish a planning guide and link it from the kitchen page",
    others: [
      ["Explain the process on the kitchen page", "Improve"],
      ["Loft conversion questions", "Set aside: not a service"],
    ],
  },
  article: {
    title: "How to plan a kitchen renovation budget",
    opening: "Start with what you want to keep. If the layout works, leave the plumbing where it is and spend on the parts you touch every day.",
    outline: ["Decide what stays", "What moves the price", "What to ask before a survey"],
    search: ["Kitchen Renovation Budget Guide | Northline Interiors", "Plan your kitchen budget in the right order, from what stays to what to ask before a survey."],
    social: "Planning a new kitchen? List what stays before you choose what’s new.",
  },
  review: {
    checks: [
      ["Matches the brand voice", "Passed"],
      ["Sources attached to factual claims", "Passed"],
      ["No prices before a survey", "Passed"],
      ["“Most kitchens take six weeks”", "Removed: no source"],
    ],
  },
  inbox: [
    ["What happened to the kitchen budgeting guide?", "Revision 2 was approved and sent to Payload CMS as a draft. It isn’t published."],
    ["What does it need now?", "An editor to publish it in the CMS. Nothing else is waiting on this piece."],
  ],
} as const;

export type StepId = "understand" | "find" | "create" | "approve" | "deliver";
export type JourneyStep = {
  id: StepId; name: string; place: string; payoff: string; detail: string; person: string; shot: ShotId;
};

export const journeySteps: readonly JourneyStep[] = [
  {
    id: "understand", name: "Understand", place: "Valley", shot: "brand",
    payoff: "CRISP learns your services, customers, voice and goals before it suggests anything.",
    detail: "Northline sells renovation work to homeowners who are nervous about cost. Brand Brain holds that, along with the goal for the quarter and the rules nobody should break. Every later step starts from it.",
    person: "Your team confirms what’s true and sets the rules.",
  },
  {
    id: "find", name: "Find", place: "Foothills", shot: "opportunity",
    payoff: "It finds an opportunity worth your time, and shows its reasoning.",
    detail: "CRISP compares what Northline offers with what its site already covers. It recommends one piece of work, says how confident it is, and sets aside a popular topic because Northline doesn’t sell it.",
    person: "Your team decides what to pursue.",
  },
  {
    id: "create", name: "Create", place: "Ridge", shot: "article",
    payoff: "Approved research becomes an article, its search details and a supporting post.",
    detail: "The draft uses research the team has accepted. It arrives as a numbered revision with a search title, a description and a social draft that makes the same point.",
    person: "Your team approves the sources and edits the draft.",
  },
  {
    id: "approve", name: "Approve", place: "Saddle", shot: "review",
    payoff: "Your reviewer sees what was checked, then decides on one exact revision.",
    detail: "Here an unsupported claim was caught and removed before the reviewer opened the piece. Approval covers revision 2 only. Change a word and it needs approving again.",
    person: "A named person approves, or sends it back.",
  },
  {
    id: "deliver", name: "Deliver", place: "Summit", shot: "inbox",
    payoff: "The approved draft reaches your CMS, and the Inbox tells you what happened.",
    detail: "In the Payload pilot, the approved revision arrives in the CMS as a draft. Ask the Inbox about it and the answer comes from the workspace’s own records.",
    person: "Your editor chooses when to publish.",
  },
];
