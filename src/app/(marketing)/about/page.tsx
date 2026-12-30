import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

const staticMetadata = createMetadata({
  title: "About CRISP | Intelligence. Orchestrated.",
  description:
    "CRISP is one intelligence layer for the technology and AI a business already uses. Meet the company behind it and how we decide what to build.",
  path: "/about",
});

const words = [
  ["Intelligence", "Knowing the business well enough to tell a useful idea from a popular one. That takes facts, goals and limits, written down and kept current."],
  ["Orchestrated", "Getting from that idea to finished work without dropping anything. People, tools and AI assistants do their part in order, and the work stops when a person is needed."],
] as const;

const PRINCIPLES = [
  { title: "Know the business first", body: "CRISP asks what you sell, who you serve and what you’d never say before it recommends anything. Advice that would suit any business is rarely worth much to yours." },
  { title: "Show the reasoning", body: "You should be able to disagree with a recommendation, which means you need to see what it’s based on. If demand is inferred and not measured, we say so." },
  { title: "Leave decisions with people", body: "AI is good at preparation. It isn’t accountable for your reputation. Approval belongs to someone with a name, and to the numbered version they read." },
  { title: "Say what isn’t ready", body: "Our roadmap separates what’s available from what’s being built and what’s planned. We have no customer results to publish yet, so we haven’t published any." },
] as const;

export async function generateMetadata() {
  const document = await getPublishedPage("/about");
  return document ? managedMetadata(document, "/about") : staticMetadata;
}

export default async function AboutPage() {
  const document = await getPublishedPage("/about");
  if (document) return <ManagedPage document={document} label="About" />;
  return (
    <>
      <PageHero
        heading="Clarity at every altitude."
        body="Most businesses don’t need more marketing. They need to know which piece of it matters now, and a dependable way to get it done. That’s what CRISP is for."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        primaryCta={{
          label: cta.primary,
          href: cta.href,
          event: "hero_cta_click",
        }}
        secondaryCta={{ label: "Explore the product", href: "/product" }}
        photo={{ src: "/brand/imagery/ascent/sequence/summit-wide.webp", position: "40% 50%" }}
      />

      <Section tone="snow">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[.85fr_1.15fr]">
          <h2 className="crisp-h2 max-w-[14ch]">Why CRISP exists.</h2>
          <div className="crisp-body grid max-w-[62ch] gap-4">
            <p>AI has made it very easy to produce things. It hasn’t made it any easier to know what’s worth doing, whether it’s true or what became of it afterwards.</p>
            <p>Plenty of businesses have excellent services and thin marketing. The knowledge is there, in people’s heads and in customer conversations. The tools are usually there too: a website, a few channels and, these days, an AI assistant. What’s missing is the layer that connects them, understands the business and keeps things moving without taking over.</p>
            <p>CRISP started life as a content tool. It’s now the place where marketing gets decided, coordinated and checked, using the technology and AI a business has already chosen. That core platform is what we sell today, and we keep improving it. Customer reviews and growth opportunities come next, as optional modules that build on it.</p>
          </div>
        </div>
      </Section>
      <Section tone="mineral">
        <h2 className="crisp-h2">What we mean by “Intelligence. Orchestrated.”</h2>
        <dl className="mt-9 grid gap-10 md:grid-cols-2 md:gap-16">{words.map(([word, meaning]) => <div key={word} className="border-t-4 border-[var(--color-summit)] pt-5"><dt className="font-display text-[clamp(2rem,4.4vw,3.8rem)] font-bold leading-none tracking-[-.045em]">{word}</dt><dd className="mt-4 max-w-[46ch] text-[var(--color-glacier)]">{meaning}</dd></div>)}</dl>
      </Section>
      <Section tone="alpine">
        <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>
            <h2 className="crisp-h2 max-w-[12ch]">How we make decisions.</h2>
            <p className="crisp-body mt-5 max-w-[40ch] text-[var(--color-muted)]">{`CRISP is created and developed by ${site.creator}, trading as ${site.legalName}, registered in Dubai, United Arab Emirates.`}</p>
          </div>
          <dl className="crisp-editorial-list">
            {PRINCIPLES.map((item) => <div key={item.title} className="border-t border-[var(--color-line)] py-6"><dt className="crisp-h3">{item.title}</dt><dd className="mt-2 max-w-[56ch] text-[var(--color-muted)]">{item.body}</dd></div>)}
          </dl>
        </div>
      </Section>

      <Section tone="snow" id="insights">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[.85fr_1.15fr]">
          <h2 className="crisp-h2 max-w-[14ch]">Who writes Insights.</h2>
          <div className="crisp-body grid max-w-[62ch] gap-4">
            <p>Insights articles are published by the CRISP team at CrisP Digital, so they carry the team’s name. We use AI tools to help prepare them, as we’d suggest you do.</p>
            <p>Facts from elsewhere are linked to their source, with the date we checked them. The rest is our opinion. Examples are illustrative unless an article says otherwise. If you find a mistake, tell us and we’ll correct it.</p>
            <p><a href={`mailto:${site.contactEmail}`} className="crisp-arrow-link break-all">{site.contactEmail}</a></p>
          </div>
        </div>
      </Section>
      <JourneyLinks page="/about" routes={["demo", "product", "roadmap"]} />
      <FinalCtaBand heading="Talk to the people building it." body="You’ll deal with us directly, and what you tell us shapes what comes next. Tell us about your business." />
    </>
  );
}
