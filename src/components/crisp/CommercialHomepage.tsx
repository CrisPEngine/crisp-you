import { cta, site } from "@/config/site";
import { ProductShot } from "./product/ProductShot";
import { CrispButton } from "./Button";
import { OfferLine } from "./LaunchOffer";
import { HeroDepth } from "./HeroDepth";
import styles from "./CommercialHomepage.module.css";

export function CommercialHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`crisp-container ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={styles.category}>AI marketing software for businesses that want to grow.</p>
          <h1 id="home-title">Know what marketing to do next. <span>Get it done.</span></h1>
          <p className={styles.lead}>CRISP finds marketing opportunities for your business, researches them and prepares website content and social posts for your approval. It works with the tools and AI assistants you already use.</p>
          <div className={styles.actions}>
            <CrispButton href={cta.href} size="lg" event="hero_cta_click" eventProps={{ location: "hero_primary" }}>{cta.primary}</CrispButton>
            <CrispButton href="/demo" variant="secondary" size="lg" className={styles.second} event="demo_engagement" eventProps={{ location: "hero" }}>See CRISP in action</CrispButton>
          </div>
          <OfferLine className={styles.offer} />
          <p className={styles.signature}><strong>{site.tagline}</strong></p>
        </div>
        <HeroDepth className={styles.art}>
          <div className={styles.wedge} />
          <picture>
            <source media="(max-width: 820px)" srcSet="/brand/imagery/alpine/alpine-900.webp" />
            { }
            <img src="/brand/imagery/alpine/alpine-1536.webp" width="1536" height="1024" alt="" fetchPriority="high" />
          </picture>
        </HeroDepth>
        <ProductShot id="opportunity" detail eager className={styles.evidence} />
      </div>
    </section>
  );
}
