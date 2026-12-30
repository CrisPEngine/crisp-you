import { sales } from "../../config/commercial";
import { metaAccounts } from "@/content/roadmap";
import type { LandingPageContent } from "@/content/landing-page";

const parent = { label: "Solutions", href: "/use-cases" };

export const useCaseLandingPages: readonly LandingPageContent[] = [
  {
    path: "/use-cases/founders",
    parent,
    crumb: "Small businesses",
    seoTitle: "CRISP for Founders and Small Businesses",
    description: "For owners of established small businesses who do the marketing themselves: know what to do next, why it matters and have the work prepared.",
    headline: "When marketing is one of your ten jobs",
    heroCopy: "You know your customers better than anyone. CRISP learns what you sell, recommends the next useful thing to do and prepares it, so you start from a decision and never from a blank page.",
    sections: [
      {
        type: "cards",
        heading: "What usually gets in the way.",
        cards: [
          { title: "Too many ideas, no order", body: "Everyone has a suggestion. Nobody can say which one is most likely to help the business this month." },
          { title: "Good answers stay in conversations", body: "You explain the same things to customers every week. Your website never does." },
          { title: "Marketing waits for a quiet day", body: "There isn’t one. So the site you were proud of three years ago still describes the business you had then." },
        ],
      },
      {
        type: "example",
        heading: "What a first opportunity could look like.",
        body: "Another small business with a familiar problem: a good service that its own website explains badly.",
        business: "A family-run heating firm that wants more servicing contracts",
        idea: "Explain what an annual boiler service includes",
        because: ["The service page gives a phone number and no detail", "Customers often ask what they’re paying for", "Servicing leads to repeat work, which is this year’s goal"],
        prepares: ["A clearer service page, with the questions answered in order", "A search title and description that match it", "A short post for customers whose service is due"],
        decision: "Is this the right service to push now, and is every detail accurate for the boilers you look after?",
      },
      {
        type: "steps",
        heading: "What it asks of you.",
        body: "How long each part takes depends on your business. The split between you and CRISP doesn’t change.",
        steps: [
          { title: "Pick one", body: "See a recommendation with its reasons. Say yes, no or not now." },
          { title: "Correct the details", body: "Question any source you don’t trust and add what only you know." },
          { title: "Approve or send back", body: "Read the finished draft with the checks already done. Nothing is published to a connected account without an approval." },
        ],
      },
    ],
    faq: [
      { question: "Do I need to be good at writing?", answer: "No. You need to know your business. CRISP prepares the draft, and you correct anything that isn’t right before it goes further." },
      { question: "How much do I have to set up?", answer: "Start with what you sell, who you serve and what you never want to say. We set up Brand Brain with you, and you can add to it later." },
      { question: "We already use an agency. Is this still useful?", answer: "It can be. CRISP gives you and your agency the same brief and a clear record of what was approved. Tell us how you work together and we’ll suggest who does what." },
    ],
    relatedLinks: [
      { label: "See a full example", href: "/demo" },
      { label: sales.pricingLink, href: "/pricing" },
      { label: "Read: a content system for founders", href: "/blog/content-system-for-founders" },
    ],
  },
  {
    path: "/use-cases/lean-teams",
    parent,
    crumb: "Lean marketing teams",
    seoTitle: "CRISP for Lean Marketing Teams",
    description: "For marketing teams of one, two or three: priorities with reasons, research and drafts prepared, and a clear answer to what’s waiting on whom.",
    headline: "Two of you. Forty requests. One clear priority.",
    heroCopy: "CRISP helps a small team decide what deserves its time, then does the preparation. When someone asks where a piece of work is, the answer is already there.",
    sections: [
      {
        type: "table",
        heading: "Where the time goes, and what changes.",
        table: {
          headers: ["Today", "With CRISP"],
          rows: [
            ["Everyone’s request is urgent", "Each opportunity shows its evidence and confidence, so you can explain why one comes first"],
            ["Research starts from an empty tab", "Sources are gathered around the questions the piece has to answer, for you to review"],
            ["“Which version is this?”", "Work is reviewed as numbered revisions, and approval belongs to one of them"],
            ["Existing pages never reach the top of the list", "Improvements to pages you have are recommended beside new ideas, with the search title and description included"],
            ["Chasing people for a status", "Ask the Inbox what’s waiting, what’s held up and what happened next"],
          ],
        },
      },
      {
        type: "example",
        heading: "How you’d explain a priority to a colleague.",
        body: "Three people want three different things this month. Here’s the case for one of them.",
        business: "A two-person team at a training company",
        idea: "Fix the course comparison page before writing anything new",
        because: ["It’s the page visitors read before they enquire", "Two courses on it have changed since it was written", "The new article ideas would all link to it"],
        prepares: ["A list of what’s out of date, with the source for each correction", "A revised page as a numbered draft", "A note of the ideas set aside, and why"],
        decision: "Agree that the comparison page comes first, and tell the other two requesters what’s next.",
      },
      {
        type: "cards",
        heading: "What stays yours.",
        cards: [
          { title: "Your calendar", body: "CRISP schedules its own work. Keep the calendar that holds everything else." },
          { title: "Your channels", body: `Approved posts can go straight to ${metaAccounts} you’ve connected. Threads depends on the permissions Meta allows. Use your existing tools for the rest.` },
          { title: "Your judgement", body: "CRISP recommends. The team decides, and can always set a recommendation aside." },
        ],
      },
    ],
    faq: [
      { question: "Can several of us use it?", answer: "Tell us who writes, who reviews and who approves. We confirm workspace access and roles when we set you up." },
      { question: "Does it replace our scheduling or analytics tools?", answer: "No. Keep them. CRISP covers deciding, planning, preparing and approving, and records what happened." },
      { question: "Can the Inbox change or publish anything?", answer: "No. It’s read-only. It answers questions from your workspace’s records." },
    ],
    relatedLinks: [
      { label: "How editorial review works", href: "/features/content-queue" },
      { label: "Who does what", href: "/how-it-works" },
      { label: "Read: build a content system", href: "/blog/how-to-build-a-content-system-for-your-business" },
    ],
  },
  {
    path: "/use-cases/consultants",
    parent,
    crumb: "Consultants",
    seoTitle: "CRISP for Consultants and Advisers",
    description: "For consultants and advisers whose reputation rests on what they publish: your rules behind every draft, sources you can inspect and approval by a named person.",
    headline: "Publish what you know without risking what you’ve built",
    heroCopy: "Clients hire you because you’re careful. CRISP helps turn your expertise into useful articles, and keeps your sources, your rules and your sign-off together.",
    sections: [
      {
        type: "cards",
        heading: "Careful by design.",
        cards: [
          { title: "Your rules come first", body: "No valuations. No promises about outcomes. No client names. Tell Brand Brain once and each new draft starts from it." },
          { title: "Claims need a source", body: "Sources stay with the draft, so a reviewer can see where a statement came from. The checks are designed to flag unsupported ones, and they can miss some." },
          { title: "Approval has a version number", body: "If a colleague edits an approved article in CRISP, the new revision needs its own decision. You can see which version was agreed, and by whom." },
        ],
      },
      {
        type: "example",
        heading: "Expertise, with review and evidence built in.",
        business: "An accountancy practice that advises owner-managed firms",
        idea: "What a buyer will ask to see before they make an offer",
        because: ["Partners answer this question in most first meetings", "It reaches owners a few years before a sale, when advice is still useful", "It leads to the review the practice wants to sell"],
        prepares: ["Research with a source beside each factual statement", "An article drafted to the “no valuations” rule", "A list of anything flagged for a partner’s view"],
        decision: "A named partner reads the exact version, adds their own judgement and approves it.",
      },
      {
        type: "steps",
        heading: "From a question you hear often to an article clients can use.",
        steps: [
          { title: "Start with the question", body: "“What will a buyer want to see?” is worth more than a list of keywords." },
          { title: "Add your view", body: "CRISP gathers research. You supply the judgement that makes it yours." },
          { title: "Have it reviewed", body: "The right partner reads the exact version that’s about to be used." },
        ],
      },
    ],
    faq: [
      { question: "Will it sound like me?", answer: "It works from the voice, examples and rules you provide, which gives it far more to go on than a one-line prompt. You’ll still want to edit, and the more specific your input, the less you’ll change." },
      { question: "Does CRISP check regulated content for compliance?", answer: "No. It checks a draft against your rules and is designed to flag unsupported claims. Your own compliance review still applies." },
      { question: "Can it help with longer articles?", answer: "Yes, including the research behind them. Start with the topics that matter most to your practice." },
    ],
    relatedLinks: [
      { label: "Trust and control", href: "/trust" },
      { label: "How editorial review works", href: "/features/content-queue" },
      { label: "Read: a workflow for consultants", href: "/blog/content-workflow-for-consultants" },
    ],
  },
  {
    path: "/use-cases/agencies",
    parent,
    crumb: "Agencies",
    seoTitle: "CRISP for Agencies",
    description: "For agencies: start with one client and see whether its voice, facts and approvals hold up, from the first recommendation to approved work.",
    headline: "Start with your most particular client",
    heroCopy: "Every client has their own language, limits and approvers. Bring one to CRISP and see how well their brief survives planning, drafting and review.",
    sections: [
      {
        type: "steps",
        heading: "Begin with one client.",
        steps: [
          { title: "Write down what the account lead knows", body: "Voice, approved facts, offers and the claims this client never makes." },
          { title: "Take one opportunity through", body: "Recommendation, research and draft, with your team correcting it as they would any other." },
          { title: "Let the client’s approver decide", body: "They see one exact revision and the checks behind it, so their yes means something." },
        ],
      },
      {
        type: "example",
        heading: "What you’d be testing.",
        body: "Pick a client whose standards are high enough to make the comparison worthwhile.",
        business: "An agency writing for an independent garden designer",
        idea: "Show how a small town garden is planned, stage by stage",
        because: ["The client’s projects page shows results and no process", "Their account lead knows it’s the first thing prospects ask", "It avoids plant prices, which this client never publishes"],
        prepares: ["Research and an article in the client’s language", "Checks against the client’s own rules", "One revision for the client’s approver"],
        decision: "Would you have been happy to send this to the client, and how much did your team have to change?",
      },
      {
        type: "cards",
        heading: "What to settle before you start.",
        cards: [
          { title: "Permission", body: "Make sure the client is happy for their material to be used in CRISP." },
          { title: "Who approves", body: "Name the person on the client’s side whose yes counts." },
          { title: "What you’ll compare", body: "Pick a recent piece of work, so you can judge the result against something real." },
        ],
      },
    ],
    faq: [
      { question: "Can we run several client brands?", answer: "Not as a standard offer yet. We suggest starting with one. An Agency plan is being designed and isn’t on sale. Tell us how you separate clients and reviewers, because it will shape what we build." },
      { question: "Is there agency pricing?", answer: `Not yet. ${sales.buying} That covers one business, so tell us how you’d use it for clients and we’ll say what’s possible.` },
    ],
    finalCtaHeading: "Bring us one client brief.",
    finalCtaCopy: "Describe the client, who approves their work and where it’s published. We’ll reply by email about whether CRISP fits.",
    relatedLinks: [
      { label: "What Brand Brain holds", href: "/features/brand-profile" },
      { label: sales.pricingLink, href: "/pricing" },
      { label: "Read: managing several brands", href: "/blog/multi-brand-content-management-for-agencies" },
    ],
  },
];

export function getUseCaseLandingPage(slug: string) {
  return useCaseLandingPages.find((p) => p.path === `/use-cases/${slug}`);
}

export function getUseCaseLandingSlugs() {
  return useCaseLandingPages.map((p) => p.path.replace("/use-cases/", ""));
}
