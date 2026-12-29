import { site } from "@/config/site";
import { ProductShot } from "./product/ProductShot";
import { CrispButton } from "./Button";
import styles from "./CommercialHomepage.module.css";

export function CommercialHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`crisp-container ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={styles.signature}>{site.tagline}</p>
          <h1 id="home-title"><span>Turn marketing</span> <span>intelligence</span> <span>into action.</span></h1>
          <p className={styles.lead}>CRISP understands your business, discovers marketing opportunities and turns them into researched, brand-aligned work. Your team stays in control.</p>
          <div className={styles.actions}>
            <CrispButton href={site.requestAccessHref} size="lg" event="hero_cta_click" eventProps={{ location: "hero_primary" }}>Request access</CrispButton>
            <CrispButton href="/demo" variant="secondary" size="lg" className={styles.second} event="demo_engagement" eventProps={{ location: "hero" }}>See CRISP in action</CrispButton>
          </div>
          <p className={styles.availability}><strong>Pilot access is open</strong> to established small businesses and lean marketing teams.</p>
        </div>
        <div className={styles.art} aria-hidden="true">
          <div className={styles.wedge} />
          <picture>
            <source media="(max-width: 820px)" srcSet="/brand/imagery/alpine/alpine-900.webp" />
            { }
            <img src="/brand/imagery/alpine/alpine-1536.webp" width="1536" height="1024" alt="" fetchPriority="high" />
          </picture>
        </div>
        <ProductShot id="opportunity" brief eager className={styles.evidence} />
      </div>
    </section>
  );
}
