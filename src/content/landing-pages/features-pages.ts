import type { LandingPageContent } from "@/content/landing-page";

const parent = { label: "Product", href: "/product" };

export const featureLandingPages: readonly LandingPageContent[] = [
  {
    path: "/features/linkedin-content-system",
    parent,
    crumb: "LinkedIn drafts",
    seoTitle: "LinkedIn Drafts That Support Your Articles | CRISP",
    description: "Prepare LinkedIn posts from work your team has already researched and approved, then approve one exact version. Direct publishing is in final checks.",
    headline: "Give your LinkedIn posts something to say",
    heroCopy: "The best posts come from work you’ve already done. CRISP drafts a supporting post alongside each article, using the same research and the same rules.",
    sections: [
      {
        type: "steps",
        heading: "One idea, two uses.",
        steps: [
          { title: "Do the thinking once", body: "The article settles the facts, the point of view and what you won’t claim." },
          { title: "Pull out one useful point", body: "The social draft makes a single point well. It doesn’t squeeze in the whole article." },
          { title: "Post it yourself", body: "Edit it, add your own aside and publish from LinkedIn. Direct publishing from CRISP is in final checks." },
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
            ["What had to be checked", "Nothing, because it says nothing", "Nothing new. The article was already approved"],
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
      { question: "Can CRISP publish to LinkedIn?", answer: "Not as an available feature yet. Direct publishing is built, and we’re repeating the live delivery test before we offer it. Until then, you publish approved posts from LinkedIn or your existing tools." },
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
    seoTitle: "Visual Direction and AI Image Prompts | CRISP",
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
          { title: "Check the rights", body: "Read the image tool’s terms for commercial use before you publish." },
        ],
      },
    ],
    faq: [
      { question: "Does CRISP make images?", answer: "Tell us what you need. If visual direction matters to your work, tell us when you request access and we’ll confirm what’s in scope." },
    ],
    relatedLinks: [
      { label: "Explore the product", href: "/product" },
      { label: "What Brand Brain holds", href: "/features/brand-profile" },
      { label: "See access & plans", href: "/pricing" },
    ],
  },
];

export function getFeatureLandingPage(slug: string) {
  return featureLandingPages.find((page) => page.path.endsWith("/" + slug));
}

export function getFeatureLandingSlugs() {
  return featureLandingPages.map((page) => page.path.split("/").pop() as string);
}
