import { sales } from "../../config/commercial";
import type { LandingPageContent } from "@/content/landing-page";
import { metaAccounts, statusSentence } from "@/content/roadmap";

// The slugs keep an earlier product name so that existing links and rankings survive.
const parent = { label: "Product", href: "/product" };

export const compareLandingPages: readonly LandingPageContent[] = [
  {
    path: "/compare/chatgpt-vs-crisp-content-engine",
    parent,
    crumb: "ChatGPT and CRISP",
    seoTitle: "ChatGPT vs CRISP: Which Do You Need?",
    description: "ChatGPT is a general assistant. CRISP is the layer that gives it, and your other tools, one understanding of your business. When you need one, and when both.",
    headline: "ChatGPT, CRISP or both?",
    heroCopy: "ChatGPT is an excellent general assistant. CRISP does a different job: it holds what your business knows, helps decide what to do next and keeps a person in charge of what goes out. The two can be connected.",
    sections: [
      {
        type: "table",
        heading: "Where each one starts and stops.",
        table: {
          headers: ["", "ChatGPT", "CRISP"],
          rows: [
            ["Starts with", "Your question or instruction", "What your business sells, who it serves and its goals"],
            ["Choosing what to work on", "Can suggest ideas when you ask", "Recommends an opportunity with its evidence and confidence"],
            ["Your brand", "Can use instructions, files and memory that you set up", "Works from a shared brand record that your team confirms"],
            ["Review", "You decide how to handle it", "Checks, numbered revisions and approval by a person"],
            ["Acting on the result", "You move the work yourself, or connect other tools", `Publishes approved posts to ${metaAccounts}. ${statusSentence("payload")}`],
            ["Everything else", "Coding, analysis, images and much more", "Not what it’s for"],
          ],
        },
      },
      {
        type: "cards",
        heading: "The same job, both ways.",
        body: "A renovation firm wants more kitchen enquiries.",
        cards: [
          { title: "With ChatGPT", body: "Someone asks for ideas, picks one, describes the business, asks for a draft, checks the facts and pastes it into the CMS. It’s quick, and it relies on that person asking the right things." },
          { title: "With CRISP", body: "The business is already described. CRISP recommends where to start and says why, plans the work around it, prepares each piece and asks a named person to approve it before it’s published." },
          { title: "What to compare", body: "Look at who chose the subject, who checked the claims and what you could prove about it a month later. The draft itself may be the smallest difference." },
        ],
      },
      {
        type: "cards",
        heading: "ChatGPT is probably enough if…",
        cards: [
          { title: "You know what to write", body: "And you mostly need help phrasing it." },
          { title: "One person does everything", body: "With no handover, there’s little need for a review record." },
          { title: "Marketing is occasional", body: "A few pieces a year don’t need a process around them." },
        ],
      },
      {
        type: "cards",
        heading: "CRISP is worth a look if…",
        cards: [
          { title: "Deciding is the hard part", body: "You could write ten things, and you’re not sure which one would help." },
          { title: "Mistakes are expensive", body: "Claims need sources, and someone specific has to approve them." },
          { title: "Work gets lost in between", body: "You want to know what was approved, what was sent and what’s still waiting." },
        ],
      },
    ],
    faq: [
      { question: "Can I use both?", answer: "Yes, if your ChatGPT plan supports custom MCP connections. On 30 December 2026, OpenAI’s help centre listed them for Business, Enterprise and Edu workspaces, on the web, with an administrator’s involvement. You then authorise it to work with your CRISP workspace. Your ChatGPT subscription covers those conversations. It doesn’t power the work CRISP runs itself." },
      { question: "Is CRISP more expensive than ChatGPT?", answer: `They’re priced for different jobs, so compare what each one does for you. ${sales.buying}` },
      { question: "How current is this comparison?", answer: "We last reviewed it in December 2026. ChatGPT changes often, so check OpenAI’s own documentation before you decide." },
    ],
    relatedLinks: [
      { label: "Compare two drafts", href: "/features/brand-profile#proof" },
      { label: "What CRISP does", href: "/product" },
      { label: "Read: AI generator or content system?", href: "/blog/ai-content-generator-vs-content-system" },
    ],
  },
  {
    path: "/compare/content-calendar-vs-content-engine",
    parent,
    crumb: "Calendars and CRISP",
    seoTitle: "Content Calendar vs CRISP: Do You Need Both?",
    description: "A content calendar tells you when. CRISP helps you decide what and why, and schedules its own approved work. How the two fit together.",
    headline: "A calendar plans the dates. Something has to choose the work.",
    heroCopy: "A content calendar is a good place to plan dates. It can’t tell you which idea deserves the slot, or whether the work behind it is ready. CRISP has a schedule too, but it starts with the choice.",
    sections: [
      {
        type: "table",
        heading: "Use each for what it’s good at.",
        table: {
          headers: ["Question", "Calendar", "CRISP"],
          rows: [
            ["When does it go out?", "Yes, for everything your team does", "Yes, for work prepared in CRISP, as a list or a calendar"],
            ["What should we do next, and why?", "No", "Recommends an opportunity and shows its reasons"],
            ["Who prepares it?", "Shows who’s assigned", "Plans the work and prepares it for your team"],
            ["Is it approved?", "Only if someone updates it", "Approval is attached to an exact revision"],
            ["Where did it end up?", "Usually a link, added by hand", "Records what was approved, sent and confirmed"],
          ],
        },
      },
      {
        type: "steps",
        heading: "How they work together.",
        steps: [
          { title: "Decide in CRISP", body: "Choose the opportunity and agree why it matters before it gets a date." },
          { title: "Give it a date", body: "Use the CRISP schedule for the work itself. Add it to your team’s calendar if launches, events and holidays live there." },
          { title: "Check in the Inbox", body: "Ask where it stands before the date arrives. Move it if it isn’t approved." },
        ],
      },
      {
        type: "cards",
        heading: "Signs the calendar isn’t the problem.",
        cards: [
          { title: "The slots are full, the results aren’t", body: "You’re publishing on time, but nobody can say what each piece was for." },
          { title: "Dates keep moving", body: "The work isn’t ready, so the plan slips. A better calendar won’t fix that." },
          { title: "Ideas come from whoever spoke last", body: "There’s a schedule, but no reason behind the order." },
        ],
      },
    ],
    faq: [
      { question: "Does CRISP have a calendar?", answer: "Yes. The schedule shows work prepared in CRISP as a list or a calendar. It isn’t a planner for everything your business does, so many teams will want to keep the one they have." },
      { question: "Can it send work to our calendar?", answer: "Not today. Tell us which one you use, because it helps us decide what to connect next." },
    ],
    relatedLinks: [
      { label: "See how a recommendation works", href: "/demo#decide" },
      { label: "Who does what", href: "/how-it-works" },
      { label: "Read: calendar or content engine?", href: "/blog/content-calendar-vs-content-engine" },
    ],
  },
];

export function getCompareLandingPage(slug: string) {
  return compareLandingPages.find((page) => page.path.endsWith("/" + slug));
}

export function getCompareLandingSlugs() {
  return compareLandingPages.map((page) => page.path.split("/").pop() as string);
}
