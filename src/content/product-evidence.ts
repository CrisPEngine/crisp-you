/**
 * First-party evidence: Folian, CRISP's own workspace. This is separate from the
 * representative Northline story in northline.ts and never stands in for a customer.
 *
 * Every image is an unedited crop of the CRISP production application, recorded
 * in the first-party Folian workspace. Nothing in a crop has been redrawn,
 * retyped or rearranged.
 *
 * `approvedBy` is the founder's sign-off for public use. Until it is set, the images
 * render on a local machine only. The repository is public, so they are not in it, and
 * every hosted build shows the written record without them.
 */
export const evidenceRecord = {
  workspace: "Folian",
  workspaceNote: "Folian is CRISP’s own first-party workspace, not a customer.",
  recordedOn: "2026-12-01",
  recordedLabel: "1 December 2026",
  release: "cdbe167",
  approvedBy: null as string | null,
} as const;

export function capturesVisible() {
  return evidenceRecord.approvedBy !== null || (!process.env.VERCEL && !process.env.VERCEL_ENV && process.env.CRISP_LOCAL_CAPTURES === "true");
}

type CaptureFile = { src: string; width: number; height: number };
export type Capture = {
  wide: CaptureFile;
  narrow: CaptureFile;
  /** Phone crop: small enough that interface text stays readable. */
  tight?: CaptureFile;
  alt: string;
  caption: string;
  claims: readonly string[];
};

const file = (name: string, width: number, height: number): CaptureFile => ({
  src: `/brand/product/${name}.webp`, width, height,
});

const captures = {
  understand: {
    wide: file("understand", 1120, 644), narrow: file("understand-narrow", 600, 424), tight: file("understand-tight", 440, 196),
    alt: "Brand Brain identity settings for the Folian workspace, holding the brand description used by later steps.",
    caption: "Brand Brain, Folian workspace", claims: ["C01"],
  },
  find: {
    wide: file("find", 1136, 410), narrow: file("find-narrow", 620, 136), tight: file("find-tight", 384, 116),
    alt: "Opportunity record for “how to track clues and reveals across a mystery novel”: inferred demand, score 0.258, medium confidence, action create, approved for production.",
    caption: "Opportunity record with its evidence type and confidence", claims: ["C02"],
  },
  research: {
    wide: file("research", 1056, 440), narrow: file("research-narrow", 620, 350), tight: file("research-tight", 612, 122),
    alt: "Research for the article, approved as version 1, with two research questions and a source from careerauthors.com.",
    caption: "Approved research, version 1", claims: ["C02"],
  },
  create: {
    wide: file("create", 1056, 370), narrow: file("create-narrow", 620, 240), tight: file("create-tight", 450, 130),
    alt: "Draft revision 1 of the article. Structural validation passed: 1,561 words against a 1,500 target, four H2 sections. Nothing is published from this page.",
    caption: "Draft, revision 1", claims: ["C02"],
  },
  approve: {
    wide: file("approve", 1136, 444), narrow: file("approve-narrow", 620, 424), tight: file("approve-tight", 440, 130),
    alt: "Approvals list. The mystery novel article is a new draft awaiting approval, and nothing has been published.",
    caption: "Approvals waiting for a person", claims: ["C03"],
  },
  deliver: {
    wide: file("deliver", 1080, 344), narrow: file("deliver-narrow", 620, 190), tight: file("deliver-tight", 466, 178),
    alt: "Status for a different article, “How To Organize Timelines In Fiction”: CMS draft sent, not published. Approving this draft does not publish the website.",
    caption: "CMS draft sent, not published", claims: ["C05"],
  },
} as const satisfies Record<string, Capture>;

/** Two separate articles. They do not add up to one finished workflow, and the page says so. */
export const firstPartyRecords = [
  {
    article: "How to track clues and reveals across a mystery novel",
    outcome: "Stopped for a person",
    summary: "CRISP drafted the article from approved research. Editorial review then asked for corrections, so it waited for a person and nothing was published.",
    facts: [["Demand", "Inferred, medium confidence"], ["Research", "Version 1, approved"], ["Draft", "Revision 1, 1,561 words"], ["Editorial review", "Corrections required"]],
    captures: [captures.find, captures.research, captures.create, captures.approve],
  },
  {
    article: "How To Organize Timelines In Fiction",
    outcome: "Sent to the CMS as a draft",
    summary: "This one had been sent to Payload CMS as a draft. The live website was not changed.",
    facts: [["Destination", "Payload CMS, pilot"], ["Status", "CMS draft sent, not published"]],
    captures: [captures.deliver],
  },
] as const satisfies readonly { article: string; outcome: string; summary: string; facts: readonly (readonly [string, string])[]; captures: readonly Capture[] }[];
