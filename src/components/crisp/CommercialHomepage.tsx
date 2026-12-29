import Link from "next/link";
import proof from "../../../content/crisp-proof-presets.json";
import { brand, site } from "@/config/site";
import { CrispButton } from "./Button";
import { Section } from "./Section";
import styles from "./CommercialHomepage.module.css";

const handover = proof.presets[0];

export function CommercialHero() {
  return (
    <section className={styles.hero}>
      <div className={`crisp-container ${styles.heroLayout}`}>
        <div className={styles.proposition}>
          <p className={styles.signature}>{site.tagline}</p>
          <h1>From brand knowledge to a reviewed draft.</h1>
          <p>Bring your brand brief, research and editorial review into one workflow. The CRISP pilot helps your team prepare content for a controlled CMS draft handoff.</p>
          <div className={styles.actions}>
            <CrispButton href={site.requestAccessHref} size="lg" event="hero_cta_click" eventProps={{ location: "hero_primary" }}>
              Request access <span aria-hidden="true">↗</span>
            </CrispButton>
            <CrispButton href="/#proof" variant="ghost" className={`crisp-arrow-link ${styles.demoLink}`} event="hero_cta_click" eventProps={{ location: "hero_secondary_proof" }}>
              Compare two drafts <span aria-hidden="true">↓</span>
            </CrispButton>
          </div>
        </div>
        <div className={styles.plate} style={{ "--ridge": `url(${brand.ridgeline768})` } as React.CSSProperties}>
          <figure className={styles.draft}>
            <figcaption><strong>Editorial draft</strong><span>Illustrative pilot example</span></figcaption>
            <div className={styles.manuscript}>
              <p className={styles.brief}>Brand brief <span>Plain language · Operations teams</span></p>
              <h2>A useful project handover</h2>
              <blockquote>{handover.brand}</blockquote>
              <p className={styles.annotation}><strong>Editor’s note</strong> Check who owns each next action.</p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

const stages = [
  { title: "Brand intelligence", value: "Carry the audience, voice and boundaries in the brief.", artifact: "Plainspoken operations audience. Use practical steps. Name the responsible person." },
  { title: "Research", value: "Build the draft around a specific question and inspect its sources.", artifact: "What must the incoming owner know before taking over the project?" },
  { title: "Content and review", value: "Have an editor inspect the next action and review the draft revision.", artifact: "Check that the decision log, unresolved risks and owner are visible in the opening." },
  { title: "Connected destinations", value: "Send a reviewed revision to Payload as a draft in the pilot.", artifact: "The publisher decides whether and when the draft is made public in Payload." },
] as const;

export function ProductShowcase() {
  return (
    <Section tone="alpine" borderTop>
      <div className={styles.showcaseHeading}>
        <h2 className="crisp-h2">One brief, from context to handoff.</h2>
        <p className="crisp-body">Follow the editorial pilot through a project handover. Each step makes a different part of the work inspectable.</p>
      </div>
      <figure className={styles.workflow}>
        <figcaption>Illustrative pilot workflow</figcaption>
        <ol>
          {stages.map(({ title, value, artifact }) => (
            <li key={title}>
              <div><h3>{title}</h3><p>{value}</p></div>
              <p className={styles.artifact}>{artifact}</p>
            </li>
          ))}
        </ol>
      </figure>
      <Link href="/product" className="crisp-arrow-link mt-6">Explore the product <span aria-hidden="true">↗</span></Link>
    </Section>
  );
}

export function AscentEditorial() {
  return (
    <section id="the-ascent" className={styles.ascent} aria-labelledby="homepage-ascent">
      <div className={`crisp-container ${styles.ascentLayout}`}>
        <div className={styles.ascentCopy}>
          <p className={styles.signature}>The Ascent</p>
          <h2 id="homepage-ascent" className="crisp-h2">Reach further with what your team knows.</h2>
          <p className="crisp-body">CRISP brings intelligence into the work itself. Editorial is the first workflow, from an understood brief to a draft the team can stand behind.</p>
          <Link href="/how-it-works" className="crisp-arrow-link mt-5">How the pilot works <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
