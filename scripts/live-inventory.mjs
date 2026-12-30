/**
 * The previous website, as crawled on 30 December 2026: its 30 sitemap addresses, article dates,
 * section links and files. This is a record of what other sites link to. Don’t edit it to make a check pass.
 */
export const livePaths = [
  "", "/pricing", "/how-it-works", "/use-cases", "/blog", "/contact",
  "/use-cases/founders", "/use-cases/consultants", "/use-cases/agencies", "/use-cases/lean-teams",
  "/features/brand-profile", "/features/content-queue", "/features/linkedin-content-system", "/features/ai-image-prompts",
  "/compare/chatgpt-vs-crisp-content-engine", "/compare/content-calendar-vs-content-engine",
  "/free-ai-content-planner", "/privacy", "/cookies", "/terms",
  "/blog/content-system-for-founders", "/blog/ai-content-generator-vs-content-system", "/blog/how-to-stay-consistent-on-linkedin",
  "/blog/how-to-build-a-content-system-for-your-business", "/blog/content-calendar-vs-content-engine", "/blog/best-ai-content-tools-for-founders",
  "/blog/turn-one-idea-into-a-month-of-content", "/blog/ai-content-with-brand-voice", "/blog/content-workflow-for-consultants",
  "/blog/multi-brand-content-management-for-agencies",
];

/** Reachable before, but never in the sitemap. */
export const liveExtras = ["/login"];

export const liveArticleDates = {
  "content-system-for-founders": "2026-05-01", "ai-content-generator-vs-content-system": "2026-05-08", "how-to-stay-consistent-on-linkedin": "2026-05-15",
  "how-to-build-a-content-system-for-your-business": "2026-05-18", "content-calendar-vs-content-engine": "2026-05-20", "best-ai-content-tools-for-founders": "2026-05-22",
  "turn-one-idea-into-a-month-of-content": "2026-05-24", "ai-content-with-brand-voice": "2026-05-26", "content-workflow-for-consultants": "2026-05-27",
  "multi-brand-content-management-for-agencies": "2026-05-27",
};

export const liveFragments = {
  "": ["product", "idea-branch", "how-it-works", "pricing"],
  "/pricing": ["compare-plans"],
  "/blog/ai-content-generator-vs-content-system": ["what-an-ai-content-generator-is-good-at", "where-a-generator-falls-short", "what-a-content-system-adds", "where-crisp-fits"],
  "/blog/ai-content-with-brand-voice": ["prompts-break-voice", "brand-led-needs", "keep-voice-consistent", "crisp-brand-voice"],
  "/blog/best-ai-content-tools-for-founders": ["what-founders-need", "tool-types", "how-to-choose", "consistency-over-volume", "where-crisp-fits"],
  "/blog/content-calendar-vs-content-engine": ["calendar-strengths", "calendar-limits", "engine-adds", "work-together", "where-crisp-fits"],
  "/blog/content-system-for-founders": ["why-founder-content-breaks", "what-a-founder-content-system-needs", "how-crisp-helps", "a-simple-founder-workflow"],
  "/blog/content-workflow-for-consultants": ["consultant-content-different", "core-parts", "good-consultant-content", "crisp-for-consultants"],
  "/blog/how-to-build-a-content-system-for-your-business": ["what-is-a-content-system", "why-businesses-struggle", "six-parts", "channel-plan", "how-crisp-supports"],
  "/blog/how-to-stay-consistent-on-linkedin": ["why-linkedin-consistency-is-hard", "build-a-repeatable-linkedin-rhythm", "turn-one-idea-into-several-posts", "how-crisp-helps-linkedin-consistency"],
  "/blog/multi-brand-content-management-for-agencies": ["why-hard-to-scale", "system-needs", "structure-for-clients", "crisp-for-agencies"],
  "/blog/turn-one-idea-into-a-month-of-content": ["core-idea", "break-into-angles", "shape-for-channels", "monthly-rhythm", "how-crisp-helps"],
};

export const liveFiles = ["/favicon.ico", "/robots.txt", "/sitemap.xml", "/llms.txt", "/llms-full.txt", "/favicon_crispContentEngine_128x128.png", "/CCE_wordmark_1080x200.png", "/CrispContentEngineLogo_white_1200x627.png", "/og/CCE-og.jpg"];
