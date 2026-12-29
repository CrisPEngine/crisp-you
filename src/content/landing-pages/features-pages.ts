import type { LandingPageContent } from "@/content/landing-page";

export const featureLandingPages: readonly LandingPageContent[] = [
  {
    path: "/features/linkedin-content-system",
    seoTitle: "LinkedIn Editorial Workflow | CRISP",
    description: "Plan LinkedIn posts around your voice, expertise and audience, then review them before your team publishes.",
    eyebrow: "LinkedIn editorial workflow",
    headline: "Give your LinkedIn posts a point of view",
    heroCopy: "Start with the topics your audience cares about, the facts you can share and the language you actually use. Explore how the CRISP editorial pilot can help prepare and review LinkedIn drafts.",
    primaryCta: "Request access",
    primaryCtaHref: "contact",
    primaryCtaEvent: "cce_contact_sales_click",
    sections: [
      {
        type: "steps",
        heading: "From a useful idea to a reviewed post",
        steps: [
          { title: "Define the voice", body: "Give the writer a clear audience, approved facts, examples and topics to avoid." },
          { title: "Draft around a theme", body: "Turn one point of view into a post with a specific example or lesson your audience can use." },
          { title: "Review before sharing", body: "Check the factual claims, tone and any client details. Your team publishes the reviewed post from its own tools." },
        ],
      },
    ],
    faq: [{
      question: "Can I publish directly to LinkedIn?",
      answer: "This pilot evaluation covers editorial preparation and review. Publish approved posts from LinkedIn or your existing publishing tools.",
    }],
    finalCtaHeading: "Try the workflow with a LinkedIn brief",
    finalCtaCopy: "Tell us who you write for and what needs to happen between an idea and a reviewed post.",
    finalCta: "Request access",
    finalCtaHref: "contact",
    finalCtaEvent: "cce_contact_sales_click",
    relatedLinks: [
      { label: "LinkedIn consistency guide", href: "/blog/how-to-stay-consistent-on-linkedin" },
      { label: "Founders use case", href: "/use-cases/founders" },
      { label: "Brand profile", href: "/features/brand-profile" },
    ],
  },
  {
    path: "/features/ai-image-prompts",
    seoTitle: "AI Image Prompts for Brand Content | CRISP Content Engine",
    description:
      "Create AI image prompts and visual direction that match your post, platform and brand instead of relying on generic stock-style creative.",
    eyebrow: "AI Image Prompts",
    headline: "AI image prompts that support the message, not generic decoration",
    heroCopy:
      "Visual content works better when the image direction is connected to the post, platform and brand. CRISP Content Engine includes AI image prompts to help users move from written content to stronger creative direction without relying on generic stock visuals.",
    primaryCta: "Start free",
    primaryCtaHref: "start",
    primaryCtaEvent: "cce_start_free_click",
    sections: [
      {
        type: "cards",
        heading: "What the prompt layer considers",
        cards: [
          { title: "Post topic", body: "The prompt reflects what the content is actually about." },
          { title: "Platform", body: "Visual direction adapts to LinkedIn, Meta or other channels." },
          { title: "Brand tone", body: "Style cues come from the brand profile." },
          { title: "Visual style", body: "Direction stays closer to the brand than random stock." },
          { title: "Image purpose", body: "Support awareness, education or campaign goals." },
          { title: "Avoidances", body: "Exclusions reduce off-brand visual choices." },
        ],
      },
      {
        type: "table",
        heading: "What changes when image direction is connected to the content",
        table: {
          headers: ["Without prompt direction", "With CRISP image prompts", "Why it matters"],
          rows: [
            [
              "Generic visual ideas",
              "Prompt tied to the post",
              "The image supports the message rather than sitting beside it",
            ],
            [
              "Weak platform fit",
              "Platform-aware direction",
              "Creative decisions match where the content will appear",
            ],
            [
              "Disconnected style",
              "Brand-informed prompt",
              "Visuals feel like part of the brand, not a random choice",
            ],
            [
              "Repeated stock clichés",
              "Clearer visual avoidances",
              "Prompts exclude the generic options by design",
            ],
            [
              "More manual work",
              "Draft image direction included",
              "Visual thinking is part of the content workflow",
            ],
          ],
        },
      },
      {
        type: "steps",
        heading: "How image prompts fit into the workflow",
        body: "AI image prompts are generated alongside the written content so visual direction is ready when the draft is ready.",
        steps: [
          {
            title: "Draft your content",
            body: "Generate a post, article or caption using your brand profile and chosen channel.",
          },
          {
            title: "Review the image prompt",
            body: "CRISP produces an AI image prompt connected to the content topic, platform and brand tone.",
          },
          {
            title: "Use or adjust the direction",
            body: "Take the prompt into your preferred image tool or edit it to match a specific brief.",
          },
          {
            title: "Publish with aligned visuals",
            body: "Post with a visual that supports the message rather than distracting from it.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "What tool should I use with the image prompts?",
        answer:
          "CRISP provides the image prompt. You can take it into any AI image generator you prefer, such as Midjourney, DALL-E or Adobe Firefly. The prompt gives you structured direction rather than a vague request.",
      },
      {
        question: "Are image prompts available on the free plan?",
        answer:
          "Yes. AI image prompts are included on the free plan alongside LinkedIn and X post exports. You can test the workflow before upgrading.",
      },
      {
        question: "How does the prompt know what style to suggest?",
        answer:
          "The prompt draws on the brand profile, post topic, platform and any visual tone cues you have set. The output is specific to the content rather than a generic image request.",
      },
    ],
    finalCtaHeading: "Create content with image direction built in",
    finalCtaCopy:
      "Start with a brand profile, generate your first posts and get image prompts that match the message and the platform.",
    finalCta: "Start free",
    finalCtaHref: "start",
    finalCtaEvent: "cce_start_free_click",
    relatedLinks: [
      { label: "Free content planner", href: "/free-ai-content-planner" },
      { label: "Brand profile", href: "/features/brand-profile" },
      { label: "Content queue", href: "/features/content-queue" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
] as const;

export function getFeatureLandingPage(slug: string) {
  return featureLandingPages.find((page) => page.path.endsWith("/" + slug));
}

export function getFeatureLandingSlugs() {
  return featureLandingPages.map((page) => page.path.split("/").pop() as string);
}
