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
          <h1>The intelligence layer for modern marketing.</h1>
          <p>Connect brand knowledge, AI and the tools you already use. Start with the CRISP editorial pilot for brand-led drafting, human review and controlled CMS handoff.</p>
          <div className={styles.actions}>
            <CrispButton href={site.requestAccessHref} size="lg" event="hero_cta_click" eventProps={{ location: "hero_primary" }}>
              Request access <span aria-hidden="true">↗</span>
            </CrispButton>
            <CrispButton href="/demo" variant="ghost" className={`crisp-arrow-link ${styles.demoLink}`} event="demo_engagement" eventProps={{ location: "hero" }}>
              See CRISP in action <span aria-hidden="true">↗</span>
            </CrispButton>
          </div>
        </div>
        <div className={styles.plate}>
          <picture className={styles.plateArt}>
            <source media="(max-width: 660px)" srcSet={brand.ridgeline768} />
            <img src={brand.ridgeline1536} alt="" fetchPriority="high" />
          </picture>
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

const capabilities = [
  { title: "Brand Brain", description: "Bring voice, audience and approved brand facts into the brief.", href: "/features/brand-profile", event: "capability_explored" },
  { title: "Research and drafting", description: "See how source notes and brand rules shape an editorial draft.", href: "/demo#workflow-demo", event: "capability_explored" },
  { title: "Editorial review", description: "Give your team space to review a revision before delivery.", href: "/features/content-queue", event: "capability_explored" },
  { title: "Connected destinations", description: "Explore the Payload draft handoff pilot and planned connectors.", href: "/integrations", event: "integration_interest" },
] as const;

export function ProductShowcase() {
  return (
    <Section tone="alpine" borderTop>
      <div className={styles.showcaseHeading}>
        <h2 className="crisp-h2">Explore the platform.</h2>
        <p className="crisp-body">The editorial pilot connects four parts of the work around a shared brief and a reviewed revision.</p>
      </div>
      <ul className={styles.capabilities}>
        {capabilities.map(({ title, description, href, event }) => (
          <li key={href}>
            <CrispButton href={href} variant="ghost" event={event} eventProps={{ location: "home_capabilities" }} className={styles.capability}>
              <span><strong>{title}</strong><span>{description}</span></span>
              <span aria-hidden="true">↗</span>
            </CrispButton>
          </li>
        ))}
      </ul>
    </Section>
  );
}
