import Link from "next/link";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { StatusTag } from "@/components/crisp/StatusTag";
import { metaAccounts, modules } from "@/content/roadmap";
import { PhoneFold } from "@/components/crisp/PhoneFold";
import { Section } from "@/components/crisp/Section";
import { Sectors } from "@/components/crisp/Sectors";
import { Disclosure } from "@/components/crisp/Disclosure";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Solutions & Use Cases | CRISP",
  description: "The marketing problems CRISP is built for: the wrong enquiries, an out-of-date website, AI that doesn’t know the business, too many requests and expertise nobody sees.",
  path: "/use-cases",
});

const problems = [
  {
    says: "We get enquiries, but not the ones we want.",
    why: "Your website probably attracts people before they understand what you do, or draws them in with subjects you don’t sell.",
    does: "CRISP compares your services and goals with what your pages say. It recommends work that helps the right customer take the next step, and is designed to set aside topics that would bring the wrong one.",
    first: "A guide that answers the question good customers ask just before they get in touch.",
    link: ["/use-cases/founders", "For founders and owners"],
  },
  {
    says: "Our website describes the business we were three years ago.",
    why: "Updating it is nobody’s job, and it’s hard to see where to begin.",
    does: "The Idea Engine looks at existing pages as well as new ideas. An improvement is a small, specific piece of work with a reason attached, such as a clearer service page or a better search title and description. It can be finished between other things.",
    first: "One service page, brought up to date with how you work now.",
    link: ["/use-cases/founders", "For founders and owners"],
  },
  {
    says: "There are two of us and forty requests.",
    why: "When every request is urgent, the team spends its time deciding and explaining, and has less left for the work.",
    does: "Opportunities arrive with evidence and confidence, so you can show a colleague why one comes first. Research and first drafts are prepared, and the Inbox answers the status questions.",
    first: "A shared list of three opportunities, with the reasons for their order.",
    link: ["/use-cases/lean-teams", "For lean marketing teams"],
  },
  {
    says: "Our AI writes well. It just doesn’t know us.",
    why: "Everyone explains the business to an assistant in their own words, so everyone gets a different answer. Nobody knows which facts were right.",
    does: "Brand Brain holds one confirmed record. Connect a supported assistant, such as Claude or ChatGPT, and it works from the same facts, limits and opportunities as everyone else, within the permissions you grant.",
    first: "The question your team asks AI most often, answered again with the right facts behind it.",
    link: ["/integrations#ai", "How your AI fits in"],
  },
  {
    says: "What we know never makes it into print.",
    why: "Your best explanations happen in client meetings. Turning one into an article takes time the expert doesn’t have, and a loose claim could do damage.",
    does: "Start from the question clients ask. CRISP researches it, prepares a draft within your rules and keeps the sources attached. The expert corrects and approves it.",
    first: "An article on a question you’ve answered in person three times this month.",
    link: ["/use-cases/consultants", "For consultants and advisers"],
  },
  {
    says: "Every client sounds different, and should.",
    why: "The account lead knows what a client would never say. A new writer or a general tool doesn’t.",
    does: "Record one client’s voice, facts and approver in Brand Brain and see how well they survive research, drafting and review.",
    first: "One client brief you’ve already delivered, so you can compare the result.",
    link: ["/use-cases/agencies", "For agencies"],
  },
] as const;

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        heading="Start with the problem you recognise."
        body="CRISP is for businesses with real expertise and limited marketing time. These are the situations it’s built for, and what it would do first in each one."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        primaryCta={{ label: cta.primary, href: cta.href, event: "hero_cta_click" }}
        secondaryCta={{ label: "See CRISP in action", href: "/demo" }}
        photo={{ src: "/brand/imagery/ascent/sequence/approach-wide.webp", position: "78% 40%" }}
      />
      <Section tone="snow">
        <h2 className="sr-only">Problems CRISP helps with</h2>
        <ul className="crisp-situations">
          {problems.map((item) => (
            <li key={item.says}>
              <h3 className="crisp-sharpen">“{item.says}”</h3>
              <div>
                <p className="crisp-body text-[var(--color-muted)]">{item.why}</p>
                <p className="crisp-body mt-4">{item.does}</p>
                <div className="mt-5"><Disclosure summary="A good first piece of work">{item.first}</Disclosure></div>
                <Link href={item.link[0]} className="crisp-arrow-link mt-2">{item.link[1]}</Link>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="alpine" id="sectors">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What that looks like in your line of work.</h2>
          <p className="crisp-body text-[var(--color-muted)]">What CRISP is told, what it would suggest and a sample of what you’d get to review.</p>
        </div>
        <div className="crisp-on-alpine"><PhoneFold label="See six kinds of business" className="mt-6"><Sectors page="/use-cases" /></PhoneFold></div>
      </Section>
      <Section tone="snow">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">When something else would serve you better.</h2>
          <p className="crisp-body text-[var(--color-muted)]">We’d rather say so here than after a call.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">
          <div><dt>You need social scheduling</dt><dd>CRISP plans, schedules and approves its own posts, and publishes to {metaAccounts}. It isn’t a full social media suite, so keep yours if you rely on one.</dd></div>
          <div><dt>You need volume above all</dt><dd>CRISP is built around choosing carefully and approving each piece. It’s the wrong choice for hundreds of pages a week.</dd></div>
          <div><dt>Nobody can review the work</dt><dd>Approval by a person is part of how it works. Someone needs an hour now and then to read and decide.</dd></div>
        </dl>
      </Section>
      <Section tone="mineral">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">All of this is CRISP Core.</h2>
          <p className="crisp-body text-[var(--color-glacier)]">You don’t need an optional module for anything on this page. Two are planned for businesses that want to go further.</p>
        </div>
        <dl className="crisp-direction mt-9">{modules.map(({ id, name, outcome, limit, status }) => <div key={id}><dt>{name}<StatusTag status={status} surface="dark" /></dt><dd>{outcome} {limit}</dd></div>)}</dl>
      </Section>
      <JourneyLinks page="/use-cases" routes={["demo", "product", "pricing"]} />
      <FinalCtaBand heading="Tell us which one is yours." body="One sentence about the problem is enough to begin. We’ll reply about whether CRISP can help with it now." />
    </>
  );
}
