import { additionalBlogPosts } from "./blog-extra";
import { statusSentence } from "./roadmap";

/** A page somebody at CRISP opened and read before it was cited. */
export type ArticleSource = { title: string; publisher: string; url: string; checked: string };

export type ArticleBlock =
  /** `cite` is the position of a source in the post’s `sources`, from 1. */
  | { type: "paragraph"; text: string; cite?: number }
  | { type: "heading"; text: string; id?: string }
  | { type: "cards"; items: { title: string; body: string }[] }
  | { type: "table"; headers: readonly string[]; rows: readonly (readonly string[])[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | {
      type: "ideaOutputs";
      core: string;
      outputs: { channel: string; format: string }[];
    }
  /** One thing the reader can do now. */
  | { type: "try"; text: string }
  | { type: "faq"; items: { question: string; answer: string }[] };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  relatedLinks?: readonly { label: string; href: string }[];
  sources?: readonly ArticleSource[];
  blocks: ArticleBlock[];
};

const updatedAt = "2026-12-30";
const checked = updatedAt;

const coreBlogPosts: BlogPost[] = [
  {
    slug: "content-system-for-founders",
    title: "A content system for founders who need to stay visible without burning out",
    seoTitle: "A Content System for Founders Who Need to Stay Visible | CRISP",
    description: "A small, realistic content system for founders: decide what’s worth saying, capture it as you work and get it approved without losing your evenings.",
    category: "Founder marketing",
    excerpt: "You already explain your business well, several times a week. The job is to stop those explanations disappearing.",
    publishedAt: "2026-05-01", updatedAt,
    relatedLinks: [
      { label: "CRISP for founders and small businesses", href: "/use-cases/founders" },
      { label: "What Brand Brain holds", href: "/features/brand-profile" },
      { label: "Turn one idea into a month of content", href: "/blog/turn-one-idea-into-a-month-of-content" },
    ],
    sources: [
      { title: "Creating helpful, reliable, people-first content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content", checked },
    ],
    blocks: [
      { type: "paragraph", text: "Most founders are good at explaining what they do. They do it on calls, in proposals and over coffee. Then they sit down to write a post and can’t think of anything to say." },
      { type: "paragraph", text: "The ideas exist. They’re in the wrong place. A useful system for a founder is mostly a way of catching what you already say and giving it somewhere to go." },
      { type: "heading", text: "Start with one page of facts", id: "facts" },
      { type: "paragraph", text: "Before any plan, write down four things: what you want to sell more of, who buys it, what they worry about beforehand and what you’d never claim. One page is enough. It saves you from explaining the business again to every freelancer, colleague and AI tool." },
      { type: "paragraph", text: "Be specific about what you don’t do as well. A clear no saves you from popular subjects that bring enquiries you’d have to turn away." },
      { type: "heading", text: "Catch the question, not the topic", id: "questions" },
      { type: "paragraph", text: "“Thought leadership” isn’t a subject. “Why does this cost more than the other quote?” is. Keep a note on your phone and add customers’ questions in their own words. The ones that come up twice are your plan." },
      { type: "table", headers: ["What you heard", "What it could become"], rows: [
        ["“How long will it take?”", "A page that explains the stages and what affects each one"],
        ["“Do we need to move out?”", "A short article with a clear answer for each type of job"],
        ["“What should I ask you?”", "A checklist you can also send before a first meeting"],
      ] },
      { type: "heading", text: "Give it a small, fixed shape", id: "shape" },
      { type: "steps", items: [
        { title: "Choose one question", body: "Pick the one closest to something you want to sell. Write one sentence on why it matters now." },
        { title: "Talk it through", body: "Record yourself answering it, as you would to a customer. That’s your best material, and it takes ten minutes." },
        { title: "Have it shaped", body: "A colleague, a freelancer or a tool turns it into a draft. Give them the page of facts too." },
        { title: "Check it properly once", body: "Read the final version for anything untrue or unlike you. Approve it, and don’t reopen it." },
      ] },
      { type: "heading", text: "Choose a pace you can keep in a bad month", id: "pace" },
      { type: "paragraph", text: "Plan for the month when a project overruns, because it’s coming. One useful piece that gets finished is worth more than a schedule of eight you feel guilty about." },
      { type: "paragraph", text: "Don’t pad it, either. Google says it has no preferred word count, and lists writing to one as a warning sign that a page is meant for search engines and not for people. Answer the question, then stop.", cite: 1 },
      { type: "heading", text: "What one week looks like", id: "week" },
      { type: "paragraph", text: "Say you run a small joinery firm. On Monday a customer asks whether oak will move in a room with underfloor heating. You answer on the phone, then write the question down. On Wednesday you record the same answer in the van. On Thursday somebody shapes it, and adds a line to the staircase page that links to it. On Friday you correct one sentence and approve it. The firm is invented. The week is realistic, and at no point did anyone sit down to “do content”." },
      { type: "try", text: "Look at your last ten customer emails. Copy out every question you answered. If two are the same, you’ve found your next article." },
      { type: "heading", text: "Where CRISP fits", id: "crisp" },
      { type: "paragraph", text: "CRISP keeps the page of facts in Brand Brain, compares it with what your website already covers and recommends the next piece of work with its reasons. It prepares the research and the draft. You decide, correct and approve. An AI assistant you connect can work from the same page of facts." },
      { type: "faq", items: [
        { question: "How often should a founder publish?", answer: "As often as you can say something useful and check it properly. Set the pace by your review time. That’s nearly always the real limit." },
        { question: "Can I hand all of it to someone else?", answer: "You can hand over the research, the drafting and the admin. The point of view and the final yes should stay with you." },
      ] },
    ],
  },
  {
    slug: "ai-content-generator-vs-content-system",
    title: "AI content generator or content system: why the difference matters",
    seoTitle: "AI Content Generator vs Content System | CRISP",
    description: "A content generator produces drafts. A content system decides what’s worth drafting, checks it and records what happened. How to tell which one you need.",
    category: "Content systems",
    excerpt: "Drafting used to be the slow part. Now it’s everything around the draft that takes the time.",
    publishedAt: "2026-05-08", updatedAt,
    relatedLinks: [
      { label: "ChatGPT and CRISP compared", href: "/compare/chatgpt-vs-crisp-content-engine" },
      { label: "How editorial review works", href: "/features/content-queue" },
      { label: "Build a content system", href: "/blog/how-to-build-a-content-system-for-your-business" },
    ],
    sources: [
      { title: "Guidance on using generative AI content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content", checked },
    ],
    blocks: [
      { type: "paragraph", text: "Ask an AI tool for an article and you’ll have one in under a minute. For many jobs that’s all you need. If your marketing still feels stuck, though, the draft probably wasn’t what was holding it up." },
      { type: "heading", text: "What a generator is good at", id: "generator" },
      { type: "paragraph", text: "A generator answers the instruction you give it. It’s excellent when you know what you want: a first version to react to, five other openings, a long report cut down to a page. The better you describe the task, the better it does." },
      { type: "paragraph", text: "That’s also the limit. It depends on someone asking the right question, supplying the right facts and noticing what’s wrong with the answer." },
      { type: "heading", text: "What happens around the draft", id: "around" },
      { type: "table", headers: ["The question", "A generator", "A content system"], rows: [
        ["Should we write this at all?", "Will write whatever you ask for", "Weighs the idea against what you sell and what you’ve covered"],
        ["Is it true?", "Can sound certain either way", "Keeps sources with claims and flags the ones without"],
        ["Does it sound like us?", "Depends on what you paste in", "Starts from a shared record of the business"],
        ["Which version was approved?", "Isn’t part of the job", "Ties approval to one version"],
        ["What happened to it?", "Isn’t part of the job", "Keeps a record of decisions and delivery"],
      ] },
      { type: "paragraph", text: "The checking matters more than it looks. Google’s guidance on generative AI asks publishers to fact-check what it writes before it goes live, and that includes the parts people forget: titles, meta descriptions, structured data and image descriptions. It also warns that producing many pages without adding value can break its spam policies.", cite: 1 },
      { type: "heading", text: "The same request, two ways", id: "example" },
      { type: "paragraph", text: "A training company wants more bookings for a first aid course. With a generator, someone asks for “a blog post about first aid at work” and gets a tidy article that any training company could publish. With a system, the first question is why people don’t book. The course page doesn’t say how long the certificate lasts, and callers keep asking. So the work becomes a clearer page, a better search description and one short post. The company is made up, but the pattern is common: the draft was never the missing piece." },
      { type: "heading", text: "How to tell which you need", id: "which" },
      { type: "cards", items: [
        { title: "A generator is enough", body: "One person chooses, writes and publishes. Mistakes are easy to put right, and the volume is low." },
        { title: "You need a system", body: "Several people are involved, claims matter, and nobody can say why the last five pieces were chosen." },
      ] },
      { type: "paragraph", text: "A system doesn’t have to be software. A shared document of facts, a short list of priorities with reasons and a named approver will take you a long way. Software helps when keeping that up by hand becomes a job of its own." },
      { type: "try", text: "Take the last piece you published. Can you say who chose the subject, where each fact came from and who approved the final version? Whichever answer is missing is the part to fix first." },
      { type: "heading", text: "Where CRISP fits", id: "crisp" },
      { type: "paragraph", text: "CRISP is the system part. It recommends what to work on, including improvements to pages you already have. It coordinates research and drafting, asks for approval and records what was sent and confirmed. Plenty of people will use it alongside a general AI assistant, which is still the better tool for a quick question." },
      { type: "faq", items: [
        { question: "Can I use ChatGPT and CRISP together?", answer: "Yes. Use a general assistant for thinking aloud and one-off tasks. Use CRISP for choosing, preparing and approving marketing work that has your name on it." },
        { question: "Does a content system guarantee better results?", answer: "No. It makes it more likely that you work on the right things and less likely that you publish something wrong. Results still depend on your offer, your market and your judgement." },
      ] },
    ],
  },
  {
    slug: "how-to-stay-consistent-on-linkedin",
    title: "How to stay consistent on LinkedIn without burning out",
    seoTitle: "How to Stay Consistent on LinkedIn Without Burning Out | CRISP",
    description: "Consistency on LinkedIn comes from a supply of things worth saying and a pace that survives a busy week. Here’s how to build both.",
    category: "LinkedIn consistency",
    excerpt: "Willpower gets you through about a fortnight. A supply of good material gets you through the year.",
    publishedAt: "2026-05-15", updatedAt,
    relatedLinks: [
      { label: "LinkedIn drafts in CRISP", href: "/features/linkedin-content-system" },
      { label: "Turn one idea into a month of content", href: "/blog/turn-one-idea-into-a-month-of-content" },
      { label: "CRISP for consultants", href: "/use-cases/consultants" },
    ],
    sources: [
      { title: "How users read on the web", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/how-users-read-on-the-web/", checked },
    ],
    blocks: [
      { type: "paragraph", text: "People rarely stop posting because they’re lazy. They stop because each post starts from nothing, and starting from nothing on a Tuesday morning is hard." },
      { type: "heading", text: "Decide what you want to be known for", id: "known-for" },
      { type: "paragraph", text: "Pick two or three subjects you can talk about without preparing. Each should sit close to something you sell. If a post doesn’t belong to one of them, it can wait, however good the idea feels at the time." },
      { type: "heading", text: "Keep raw material, not finished posts", id: "raw-material" },
      { type: "paragraph", text: "A drawer full of half-written posts goes stale. A list of observations doesn’t. Write down the thing a customer misunderstood, the advice you gave twice, the job that went differently from the plan. Two lines each." },
      { type: "cards", items: [
        { title: "A question you answered", body: "Explain it as you did in the meeting, including the part that surprised them." },
        { title: "A decision you made", body: "Say what you chose, what you gave up and how you knew." },
        { title: "A mistake worth sharing", body: "Yours, not a client’s. Say what you do differently now." },
        { title: "A common belief you’d challenge", body: "Be fair to it first, then explain what it misses." },
      ] },
      { type: "heading", text: "Separate writing from posting", id: "separate" },
      { type: "steps", items: [
        { title: "Collect during the week", body: "Two lines at a time, whenever something happens." },
        { title: "Write in one sitting", body: "Choose the three strongest notes and draft them together. It’s easier once you’ve started." },
        { title: "Leave them overnight", body: "Read them again the next day. Cut the first sentence if the second one is better. It often is." },
        { title: "Post, then stay a while", body: "Answer the replies. That’s where the next notes come from." },
      ] },
      { type: "heading", text: "Make the first line do some work", id: "first-line" },
      { type: "paragraph", text: "People skim. In a well-known study of web pages, 79% of the people tested scanned any new page, and only 16% read word by word. A shorter version of the same page scored 58% better for usability. It was published in 1997 and it wasn’t about LinkedIn, so treat it as a principle and not as a forecast. The principle holds up: say the useful thing first.", cite: 1 },
      { type: "table", headers: ["First line that waits", "First line that works"], rows: [
        ["“I’ve been thinking a lot lately about pricing…”", "“We lost a job last month because our quote was too short.”"],
        ["“Excited to share some thoughts on hiring!”", "“Ask what they’d stop doing. It tells you more than their CV.”"],
      ] },
      { type: "heading", text: "Set the pace by your worst week", id: "pace" },
      { type: "paragraph", text: "Choose a number you could manage in a week with two deadlines and a sick child. You can always do more. What people notice is the silence after a busy patch." },
      { type: "try", text: "Write down three things you explained to someone this week. Don’t improve them. That’s next week’s material." },
      { type: "heading", text: "Where CRISP fits", id: "crisp" },
      { type: "paragraph", text: `When CRISP prepares an article, it can draft a supporting post from the same research. You approve it, add the part only you could know and post it yourself. ${statusSentence("linkedin")}` },
      { type: "faq", items: [
        { question: "Do I need to post every day?", answer: "No. Post when you have something useful to say, at a pace you can keep. Most people would do better with fewer posts and more thought." },
        { question: "Should I use AI to write my posts?", answer: "It can help with structure and a first draft. Give it something real to work from, and take out anything you wouldn’t say out loud." },
      ] },
    ],
  },
];

export const blogPosts: BlogPost[] = [...coreBlogPosts, ...additionalBlogPosts].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
);

/** The 1200×630 card shown when an article is shared. One per article. */
export const articleCard = (slug: string) => `/brand/insights/${slug}.jpg`;

export const blogSlugs = blogPosts.map((post) => post.slug);

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function extractArticleFaq(blocks: ArticleBlock[]) {
  return blocks
    .filter((block): block is Extract<ArticleBlock, { type: "faq" }> => block.type === "faq")
    .flatMap((block) => block.items);
}
