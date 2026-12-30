import { sales } from "../../config/commercial";
import type { LandingPageContent } from "@/content/landing-page";
import { state, statusSentence } from "@/content/roadmap";

const parent = { label: "Product", href: "/product" };

export const featureLandingPages: readonly LandingPageContent[] = [
  {
    path: "/features/linkedin-content-system",
    parent,
    crumb: "LinkedIn drafts",
    seoTitle: "LinkedIn Drafts That Support Your Articles | CRISP",
    description: `Prepare LinkedIn posts from work your team has already researched, approve them and post them yourself. ${statusSentence("linkedin")}`,
    headline: "Give your LinkedIn posts something to say",
    heroCopy: "The best posts come from work you’ve already done. CRISP drafts a supporting post alongside each article, using the same research and the same rules.",
    sections: [
      {
        type: "steps",
        heading: "One idea, two uses.",
        steps: [
          { title: "Do the thinking once", body: "The article settles the facts, the point of view and what you won’t claim." },
          { title: "Pull out one useful point", body: "The social draft makes a single point well. It doesn’t squeeze in the whole article." },
          { title: "Post it yourself", body: `Approve it, add your own aside and publish from LinkedIn. ${statusSentence("linkedin")}` },
        ],
      },
      {
        type: "cards",
        heading: "What you can do today, and what you can’t.",
        cards: [
          { title: "Prepare and approve", body: "Draft a supporting post from an article’s research, check it against your rules and approve a numbered version." },
          { title: "Post it by hand", body: "Copy the approved text into LinkedIn, add an image if you want one and post it from your own account. CRISP won’t know it’s live unless you record it." },
          { title: "Wait for direct publishing", body: `LinkedIn publishing is ${state("linkedin")}. We’re repeating the live delivery test, and we’ll confirm which account types it covers when that’s finished.` },
        ],
      },
      {
        type: "table",
        heading: "Why the source material matters.",
        body: "Two posts from the same renovation firm. Both are illustrative.",
        table: {
          headers: ["", "Written on its own", "Drafted from an approved article"],
          rows: [
            ["The post", "“Dreaming of a new kitchen? Our experts are here to help!”", "“Planning a new kitchen? List what stays before you choose what’s new.”"],
            ["What the reader gets", "A reminder that the firm exists", "Something to do this evening"],
            ["Where it leads", "The homepage", "The guide that explains the next step"],
            ["What had to be checked", "Nothing, because it says nothing", "That it says the same thing as the approved article"],
          ],
        },
      },
      {
        type: "cards",
        heading: "What makes it sound like a person.",
        cards: [
          { title: "Your own detail", body: "CRISP can prepare the point. The story about last Tuesday’s site visit has to come from you, and it’s often the part people remember." },
          { title: "One idea at a time", body: "If a draft makes two points, keep the better one. The other is your next post." },
          { title: "A reason to reply", body: "Ask a question you’d like answered. What people say is useful when you choose the next opportunity." },
        ],
      },
    ],
    faq: [
      { question: "Can CRISP publish to LinkedIn?", answer: "Not as something to rely on yet. The connection, drafting and publishing are built, and we’re repeating the live delivery test. Until that’s done, you post approved drafts from LinkedIn or your existing tools." },
      { question: "How often should we post?", answer: "As often as you have something useful to say. A steady pace you can keep is better than a busy fortnight followed by silence." },
    ],
    relatedLinks: [
      { label: "See a draft take shape", href: "/demo#execute" },
      { label: "What Brand Brain holds", href: "/features/brand-profile" },
      { label: "Read: staying consistent on LinkedIn", href: "/blog/how-to-stay-consistent-on-linkedin" },
    ],
  },
  {
    path: "/features/ai-image-prompts",
    parent,
    crumb: "Visual direction",
    seoTitle: "Visual Concepts and AI Image Prompts | CRISP",
    description: "How to brief an image, for a photographer, a designer or an AI tool, so that it supports the message and fits the brand.",
    headline: "Brief the image, not just the words",
    heroCopy: "A picture should help someone understand the point. Whoever makes it, a photographer, a designer or an AI tool, they need a better brief than “something modern”.",
    sections: [
      {
        type: "table",
        heading: "What a useful visual brief says.",
        body: "Here’s one for an article about planning a kitchen budget.",
        table: {
          headers: ["Ask", "Weak", "Useful"],
          rows: [
            ["What should it show?", "A beautiful kitchen", "A half-finished kitchen with the old units still in place"],
            ["Why this image?", "It looks good", "The article is about deciding what to keep"],
            ["Where will it appear?", "Online", "Across the top of an article, cropped wide, and square on social"],
            ["What should it avoid?", "Nothing generic", "Smiling couples, spotless worktops and fake price tags"],
          ],
        },
      },
      {
        type: "steps",
        heading: "Write the brief in this order.",
        steps: [
          { title: "Say what the reader should understand", body: "One sentence. If you can’t write it, the article may not have a clear point yet." },
          { title: "Describe the scene", body: "Who or what is in it, what’s happening and what’s been left unfinished." },
          { title: "Set the limits", body: "The crop, the colours that belong to your brand and the clichés you don’t want to see." },
        ],
      },
      {
        type: "cards",
        heading: "Before you use an AI image.",
        cards: [
          { title: "Don’t show work you didn’t do", body: "A generated kitchen must never stand in for a real project." },
          { title: "Check the details", body: "Hands, tools, text and safety equipment are where mistakes hide." },
          { title: "Say what it is", body: "If a reader could take it for a photograph of your work, tell them it isn’t." },
          { title: "Check the rights", body: "Read the image tool’s terms for commercial use before you publish." },
        ],
      },
    ],
    faq: [
      { question: "Does CRISP make images?", answer: "It prepares visual concepts and written prompts that suit an article. Making a finished image is a separate step. It depends on the image service set up for your workspace and has a limit, so we confirm whether it’s included before you start. A person still chooses and approves what’s used." },
      { question: "Can we use our own photographs?", answer: "Yes, and for real work you should. Generated images suit ideas and explanations. They should never stand in for a project, a place or a person." },
    ],
    relatedLinks: [
      { label: "Explore the product", href: "/product" },
      { label: "What Brand Brain holds", href: "/features/brand-profile" },
      { label: sales.pricingLink, href: "/pricing" },
    ],
  },
];

export function getFeatureLandingPage(slug: string) {
  return featureLandingPages.find((page) => page.path.endsWith("/" + slug));
}

export function getFeatureLandingSlugs() {
  return featureLandingPages.map((page) => page.path.split("/").pop() as string);
}
