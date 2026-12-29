import Link from "next/link";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { Disclosure } from "@/components/crisp/Disclosure";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Solutions & Use Cases | CRISP",
  description: "The marketing problems CRISP is built for: the wrong enquiries, an out-of-date website, expertise nobody sees, too many requests and slow approvals.",
  path: "/use-cases",
});

const problems = [
  {
    says: "We get enquiries, but not the ones we want.",
    why: "Your website probably attracts people before they understand what you do, or draws them in with subjects you don’t sell.",
    does: "CRISP compares your services and goals with what your pages say. It recommends work that helps the right customer take the next step, and sets aside topics that would bring the wrong one.",
    first: "A guide that answers the question good customers ask just before they get in touch.",
    link: ["/use-cases/founders", "For founders and owners"],
  },
  {
    says: "Our website describes the business we were three years ago.",
    why: "Updating it is nobody’s job, and it’s hard to see where to begin.",
    does: "The Idea Engine looks at existing pages as well as new ideas. An improvement is a small, specific piece of work with a reason attached, so it can be finished between other things.",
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
      <StructuredData data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Use cases", path: "/use-cases" }])} />
      <PageHero
        heading="Start with the problem you recognise."
        body="CRISP is for businesses with real expertise and limited marketing time. These are the situations it’s built for, and what it would do first in each one."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        primaryCta={{ label: cta.primary, href: site.requestAccessHref, event: "hero_cta_click" }}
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
      <Section tone="alpine">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">When something else would serve you better.</h2>
          <p className="crisp-body text-[var(--color-muted)]">We’d rather say so here than after a call.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">
          <div><dt>You need social scheduling</dt><dd>CRISP drafts supporting posts. It doesn’t schedule or publish them, so keep the tool you use.</dd></div>
          <div><dt>You need volume above all</dt><dd>CRISP is built around choosing carefully and approving each piece. It’s the wrong shape for hundreds of pages a week.</dd></div>
          <div><dt>Nobody can review the work</dt><dd>Approval by a person is part of how it works. Someone needs an hour now and then to read and decide.</dd></div>
        </dl>
      </Section>
      <JourneyLinks page="/use-cases" routes={["demo", "product", "pricing"]} />
      <FinalCtaBand heading="Tell us which one is yours." body="One sentence about the problem is enough to begin. We’ll reply about whether CRISP can help with it now." />
    </>
  );
}
