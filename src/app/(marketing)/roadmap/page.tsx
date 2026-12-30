import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { PageHero } from "@/components/crisp/PageHero";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { PhoneFold } from "@/components/crisp/PhoneFold";
import { Rail } from "@/components/crisp/Rail";
import { Section } from "@/components/crisp/Section";
import { StatusTag } from "@/components/crisp/StatusTag";
import { building, core, modules, planned, roadmapReviewed, statusMeaning, type RoadmapItem } from "@/content/roadmap";
import { cta } from "@/config/site";
import styles from "./roadmap.module.css";

export const metadata = createMetadata({
  title: "Product Roadmap: Available, In Development, Planned | CRISP",
  description: "What CRISP can do today, what’s in development and what’s planned, including CRISP Reviews, CRISP Growth, competitor monitoring and more CMS connections.",
  path: "/roadmap",
});

const rail = [{ id: "available", label: "CRISP Core" }, { id: "in-development", label: "In development" }, { id: "planned", label: "Planned" }];

const stages = [
  ["Look when you ask", "You ask for a check, and CRISP reports what it found with its reasons."],
  ["Look at set times", "The same checks run on a schedule you choose, so the work is done before you ask."],
  ["Look when something happens", "An urgent review or a competitor’s change prompts a check by itself."],
] as const;

const faq = [
  { question: "Why aren’t there any dates?", answer: "Because a date is a promise, and we’d have to make it before the testing is finished. Something moves to Available when it works in the live product and we have the evidence. The date at the top shows when we last checked." },
  { question: "What does “final verification” mean?", answer: "The capability is built, and we’re testing it again from end to end in the live product. We don’t ask you to rely on it until that’s done." },
  { question: "Do features change after they’re available?", answer: "Yes. Available means you can use it, not that it’s finished. We keep improving what’s live, and each status is checked again when something important changes." },
  { question: "Do I need Reviews or Growth?", answer: "No. CRISP Core doesn’t depend on them. They’re planned as optional modules, so you’d add one only if you want it, and nothing joins your plan by itself." },
  { question: "Should I choose CRISP for something that’s planned?", answer: "No. Choose it for what’s available today. If something planned would decide it for you, tell us, and we’ll be straight about where it stands." },
  { question: "Can we influence what comes next?", answer: "Yes. Tell us which system, review source or check would make the biggest difference to your business. It helps us decide the order." },
] as const;

function Rows({ items, dark = false }: { items: readonly RoadmapItem[]; dark?: boolean }) {
  return (
    <ul className={styles.rows}>
      {items.map((item) => (
        <li key={item.id} id={item.id}>
          <h3>{item.href ? <Link href={item.href}>{item.name}</Link> : item.name}</h3>
          <div><p className={styles.outcome}>{item.outcome}</p><p>{item.detail}</p></div>
          {item.status !== "Available" && <StatusTag status={item.status} surface={dark ? "dark" : "light"} />}
        </li>
      ))}
    </ul>
  );
}

export default function RoadmapPage() {
  return (
    <>
      <PageViewTracker event="landing_view" props={{ page: "/roadmap" }} />
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Roadmap" }]}
        heading="What you can use now, and where CRISP is going."
        body="CRISP Core is available, with new capabilities released regularly. Optional modules and more connections will follow. This page keeps what works today apart from what we’re still building."
        primaryCta={{ label: cta.primary, href: cta.href, event: "hero_cta_click" }}
        secondaryCta={{ label: "See what’s planned", href: "#planned" }}
        photo={{ src: "/brand/imagery/ascent/sequence/traverse-wide.webp", position: "40% 45%" }}
      />
      <div className={styles.stages}>
        <Rail items={rail} label="Stages of the roadmap" className="crisp-rail-bar" />

        <section id="available" className={styles.available} data-crisp-theme="mineral" aria-labelledby="available-title">
          <div className="crisp-container">
            <header className={styles.head}>
              <h2 id="available-title" className="crisp-h2">CRISP Core</h2>
              <p>What you get today. {statusMeaning.Available} Last checked on {roadmapReviewed}.</p>
            </header>
            <Rows items={core} dark />
          </div>
        </section>

        <section id="in-development" className={styles.building} aria-labelledby="building-title">
          <div className="crisp-container">
            <header className={styles.head}>
              <h2 id="building-title" className="crisp-h2">In development</h2>
              <p>Being built or tested now. <strong>Final verification.</strong> {statusMeaning["Final verification"]}</p>
            </header>
            <Rows items={building} />
          </div>
        </section>

        <section id="planned" className={styles.planned} aria-labelledby="planned-title">
          <div className="crisp-container">
            <header className={styles.head}>
              <h2 id="planned-title" className="crisp-h2">Planned</h2>
              <p>{statusMeaning.Planned} First, two optional modules that would build on CRISP Core.</p>
            </header>
            <div className={styles.modules}>
              {modules.map((module) => (
                <article key={module.id} id={module.id}>
                  <h3>{module.name}</h3>
                  <StatusTag status={module.status} label={`${module.status} optional module`} />
                  <p className={styles.promise}>{module.outcome}</p>
                  <PhoneFold label="What it’s being designed to do">
                    <h4 className="max-md:sr-only">What it’s being designed to do</h4>
                    <ul>{module.does.map((item) => <li key={item}>{item}</li>)}</ul>
                  </PhoneFold>
                  <p className={styles.limit}>{module.limit}</p>
                </article>
              ))}
              <p className={styles.engine}><strong>Both build on CRISP Core.</strong> <span>They’ll share its Brand Brain, approvals, connections and usage limits. What they find becomes an opportunity, chosen by your team and carried out like any other piece of work.</span></p>
            </div>
            <PhoneFold label={`See ${planned.length} more planned features`}><Rows items={planned} /></PhoneFold>
          </div>
        </section>
      </div>
      <Section tone="mineral">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">How monitoring will develop.</h2>
          <p className="crisp-body text-[var(--color-glacier)]">Reviews, competitors and search will follow the same planned path. The first step has to be useful by itself before we build the next.</p>
        </div>
        <PhoneFold label="See the steps" tone="dark" className="mt-6"><ol className="crisp-sequence crisp-sequence-dark mt-9">{stages.map(([title, detail]) => <li key={title}><h3 className="font-display text-xl font-semibold leading-tight">{title}</h3><p className="mt-2 text-[var(--color-glacier)]">{detail}</p></li>)}</ol></PhoneFold>
      </Section>
      <Section tone="snow"><div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16"><h2 className="crisp-h2">About this page.</h2><FaqAccordion items={faq} /></div></Section>
      <JourneyLinks page="/roadmap" routes={["product", "integrations", "pricing"]} />
      <FinalCtaBand heading="Tell us what would help most." body="Say which tools you use and what you’d want CRISP to watch or do. We’ll reply about what’s possible today." />
    </>
  );
}
