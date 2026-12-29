import { brand, site } from "@/config/site";
import { BrandMark } from "./BrandMark";
import { CrispButton } from "./Button";
import styles from "./HomeHero.module.css";

const stages = ["Brand context", "Research", "Draft", "Human review", "CMS draft"];

export function HomeHero({ direction = "monumental" }: { direction?: "monumental" | "editorial" }) {
  const monumental = direction === "monumental";

  return (
    <section className={monumental ? styles.monumental : styles.editorial} data-crisp-theme={monumental ? "mineral" : undefined}>
      <div className={styles.architecture} aria-hidden="true">
        {monumental && <div className={styles.ridge} style={{ "--ridge": `url(${brand.ridgeline768})` } as React.CSSProperties} />}
        <BrandMark variant="monogram" tone={monumental ? "alpine" : "mineral"} decorative className={styles.monogram} />
        <div className={styles.diagonal} />
      </div>
      <div className={`crisp-container ${styles.layout}`}>
        <div className={styles.proposition}>
          <p className={styles.signature}>{site.tagline}</p>
          <h1>Your brand’s intelligence.<br className={styles.desktopBreak} /> <em>Put to work.</em></h1>
          <div className={styles.intro}>
            <p>CRISP connects brand knowledge, research and editorial review. Prepare brand-led drafts your team can approve and send to a supported CMS.</p>
            <div className={styles.actions}>
              <CrispButton href={site.requestAccessHref} size="lg" event="hero_cta_click" eventProps={{ location: "hero_primary" }}>
                Request access <span aria-hidden="true">↗</span>
              </CrispButton>
              <CrispButton href="/features/brand-profile#proof" variant={monumental ? "dark-secondary" : "secondary"} size="lg" event="hero_cta_click" eventProps={{ location: "hero_secondary_proof" }}>
                See the proof <span aria-hidden="true">↓</span>
              </CrispButton>
            </div>
          </div>
        </div>
        <figure className={styles.figure}>
          <figcaption><strong>From brief to CMS draft</strong><span>Illustrative workflow</span></figcaption>
          <ol>
            {stages.map((stage) => <li key={stage} data-review={stage === "Human review" ? "true" : undefined}>{stage}</li>)}
          </ol>
          {!monumental && <p>A shared brand brief guides the work. Your team decides what’s ready to send.</p>}
        </figure>
      </div>
    </section>
  );
}
