import proof from "../../../content/crisp-proof-presets.json";
import { brand, site } from "@/config/site";
import { CrispButton } from "./Button";
import styles from "./CommercialHomepage.module.css";

const handover = proof.presets[0];

export function CommercialHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className="crisp-container">
        <div className={styles.masthead}>
          <p className={styles.signature}>{site.tagline}</p>
          <h1 id="home-title">The intelligence layer for modern marketing.</h1>
          <div className={styles.lead}>
            <p>The CRISP editorial pilot turns brand knowledge into researched drafts your team can review and send to Payload CMS.</p>
            <div className={styles.actions}>
              <CrispButton href={site.requestAccessHref} event="hero_cta_click" eventProps={{ location: "hero_primary" }}>
                Request access <span aria-hidden="true">↗</span>
              </CrispButton>
              <CrispButton href="/demo" variant="ghost" event="demo_engagement" eventProps={{ location: "hero" }}>
                See CRISP in action <span aria-hidden="true">↗</span>
              </CrispButton>
            </div>
          </div>
        </div>
        <figure className={styles.spread}>
          <figcaption className={styles.caption}>
            <span>From brief to draft</span>
            <span>Illustrative pilot example</span>
          </figcaption>
          <div className={styles.evidence}>
            <div>
              <p className={styles.label}>Brand brief</p>
              <p>Write for operations teams. Use plain language and name the person responsible for each next action.</p>
            </div>
            <div className={styles.excerpt}>
              <p className={styles.label}>Brand-led draft</p>
              <p className={styles.draftTitle}>A useful project handover</p>
              <blockquote>{handover.brand}</blockquote>
            </div>
            <picture className={styles.plateArt}>
              <source media="(max-width: 1023px)" srcSet={brand.ridgeline768} />
              <img src={brand.ridgeline1536} alt="" fetchPriority="high" />
            </picture>
          </div>
        </figure>
      </div>
    </section>
  );
}
