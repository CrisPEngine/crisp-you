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
    "CRISP is AI marketing software for businesses worldwide, made by a company founded in Dubai. Why it exists, who’s behind it and how we decide what to build.",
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
          <h2 className="crisp-h2 max-w-[9.4em]">Why CRISP exists.</h2>
          <div className="crisp-body grid max-w-[62ch] gap-4">
            <p>AI has made it very easy to produce things. It hasn’t made it any easier to know what’s worth doing, whether it’s true or what became of it afterwards.</p>
            <p>Plenty of businesses have excellent services and thin marketing. The knowledge is there, in people’s heads and in customer conversations. The tools are usually there too: a website, a few channels and, these days, an AI assistant. What’s missing is something that understands the business and keeps the work moving without taking over.</p>
            <p>CRISP started life as a content tool. It’s now where marketing gets decided, prepared and checked. CRISP Core is what we sell today.</p>
          </div>
        </div>
      </Section>
      <Section tone="alpine" id="company">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[.85fr_1.15fr]">
          <h2 className="crisp-h2 max-w-[9.4em]">Who’s behind it.</h2>
          <div>
            <div className="crisp-body grid max-w-[62ch] gap-4">
              <p>CRISP is made by {site.creator}, a digital growth studio founded in Dubai by {site.founder} after more than two decades in digital marketing, brand, ecommerce and customer experience, across consumer products, finance, automotive, telecommunications and hospitality.</p>
              <p>The studio works by a simple rule: “If it does not add value, do not do it.” CRISP asks the same of your marketing, which is why it starts with what’s worth doing and gives you the reason.</p>
            </div>
            <dl className="crisp-article-list mt-6">
              <div><dt>Legal operator</dt><dd>{site.legalName}, Free Zone Establishment</dd></div>
              <div><dt>Licensing authority</dt><dd>{site.licensingAuthority}, Government of Sharjah (licence {site.licenceNumber})</dd></div>
              <div><dt>Registered address</dt><dd>{site.registeredAddress}</dd></div>
              <div><dt>Who it’s for</dt><dd>Established businesses and lean marketing teams, worldwide. We’re starting with the United States, the United Kingdom, Australia and the United Arab Emirates</dd></div>
              <div><dt>Contact</dt><dd><a href={`mailto:${site.contactEmail}`} className="break-all underline underline-offset-4">{site.contactEmail}</a></dd></div>
            </dl>
            <p className="mt-4 text-sm text-[var(--color-muted)]">CRISP at crisp.you is marketing software. It isn’t connected to Crisp, the customer messaging service.</p>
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
            <h2 className="crisp-h2 max-w-[8.0em]">How we make decisions.</h2>
          </div>
          <dl className="crisp-editorial-list">
            {PRINCIPLES.map((item) => <div key={item.title} className="border-t border-[var(--color-line)] py-6"><dt className="crisp-h3">{item.title}</dt><dd className="mt-2 max-w-[56ch] text-[var(--color-muted)]">{item.body}</dd></div>)}
          </dl>
        </div>
      </Section>

      <Section tone="snow" id="insights">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[.85fr_1.15fr]">
          <h2 className="crisp-h2 max-w-[9.4em]">Who writes Insights.</h2>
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
