import { sales } from "../config/commercial";
import { blogPosts } from "./blog";
import { compareLandingPages } from "./landing-pages/compare-pages";
import { featureLandingPages } from "./landing-pages/features-pages";
import { freePlannerLandingPage } from "./landing-pages/free-planner-page";
import { useCaseLandingPages } from "./landing-pages/use-cases-pages";
import type { LandingPageContent } from "./landing-page";

/**
 * Every public page that may be indexed. The sitemap, the llms files and the route checks read from here.
 * `modified` is the day the main content last changed in a way a reader would notice. Update it by hand
 * when that happens, never on every release: search engines ignore dates that turn out to be wrong.
 */
export type RouteType = "core" | "use-case" | "feature" | "compare" | "guide" | "blog" | "legal";
export type PublicRoute = { path: string; label: string; type: RouteType; summary: string; modified: string };

const launch = "2026-12-30";
const core = (path: string, label: string, summary: string, modified = launch): PublicRoute => ({ path, label, type: "core", summary, modified });
const landing = (type: RouteType) => (page: LandingPageContent): PublicRoute => ({ path: page.path, label: page.crumb, type, summary: page.description, modified: launch });

export const coreRoutes: readonly PublicRoute[] = [
  core("", "Home", "What CRISP does, who it’s for, what it costs and how one opportunity becomes finished work."),
  core("/product", "Product", "Each part of CRISP: what it works from, an example and where it stops."),
  core("/demo", "Demo", "One opportunity followed from start to finish, on CRISP’s own screens with demo data, and one real article from our own business."),
  core("/how-it-works", "How it works", "What CRISP prepares, what your team decides and where work stops for a person."),
  core("/integrations", "Integrations", "What connects today, what doesn’t yet and how AI is paid for."),
  core("/roadmap", "Roadmap", "The current status of every capability, with the date it was last checked."),
  core("/pricing", sales.pricingLabel, sales.pricingSummary),
  core("/trust", "Trust", "Human approval, AI permissions, business data and what CRISP doesn’t claim."),
  core("/about", "About CRISP", "Why CRISP exists, who makes it and how Insights articles are written.", "2026-12-31"),
  core("/contact", "Get launch access", "Ask for launch access, or send a question."),
];

export const useCaseRoutes: readonly PublicRoute[] = [
  { path: "/use-cases", label: "Solutions", type: "use-case", summary: "The marketing problems CRISP is built for, and when something else would serve you better.", modified: launch },
  ...useCaseLandingPages.map(landing("use-case")),
];

export const featureRoutes: readonly PublicRoute[] = [
  { path: "/features/brand-profile", label: "Brand Brain", type: "feature", summary: "The shared record of what you sell, who you serve, how you sound and what you won’t say.", modified: launch },
  { path: "/features/content-queue", label: "Editorial review", type: "feature", summary: "Checks before a person reads, then a decision on a numbered revision.", modified: launch },
  ...featureLandingPages.map(landing("feature")),
];

export const compareRoutes: readonly PublicRoute[] = compareLandingPages.map(landing("compare"));
export const guideRoutes: readonly PublicRoute[] = [landing("guide")(freePlannerLandingPage)];

export const blogRoutes: readonly PublicRoute[] = [
  { path: "/blog", label: "Insights", type: "blog", summary: "Practical guides for businesses that do their own marketing.", modified: launch },
  ...blogPosts.map((post): PublicRoute => ({ path: `/blog/${post.slug}`, label: post.title, type: "blog", summary: post.description, modified: post.updatedAt ?? post.publishedAt })),
];

export const legalRoutes: readonly PublicRoute[] = [
  { path: "/privacy", label: "Privacy Policy", type: "legal", summary: "How personal data is collected, used and protected.", modified: "2026-12-31" },
  { path: "/cookies", label: "Cookies Policy", type: "legal", summary: "Essential storage and optional analytics.", modified: "2026-12-31" },
  { path: "/terms", label: "Terms of Service", type: "legal", summary: "The terms that govern use of the website and application.", modified: "2026-12-31" },
];

/** One entry per address. A path listed twice is a mistake, and `npm run verify:routes` reports it. */
export const publicRoutes: readonly PublicRoute[] = [
  ...coreRoutes, ...useCaseRoutes, ...featureRoutes, ...compareRoutes, ...guideRoutes, ...blogRoutes, ...legalRoutes,
];
