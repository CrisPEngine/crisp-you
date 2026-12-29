import Link from "next/link";
import { brand, site } from "@/config/site";
import proof from "../../../../content/crisp-proof-presets.json";
import { CrispButton } from "../Button";
import styles from "./CreativeHeroes.module.css";

export const example = proof.presets[0];

export function ReviewLinks({ current }: { current: "light" | "precision" | "ascent" }) {
  return (
    <nav className={styles.reviewLinks} aria-label="Creative review">
      <div className={styles.frame}>
        {current !== "light" && <Link href="/creative-review/light-graphic-alpine">Light Graphic Alpine <span aria-hidden="true">↗</span></Link>}
        {current !== "precision" && <Link href="/creative-review/precision-editorial">Precision Editorial <span aria-hidden="true">↗</span></Link>}
        {current !== "ascent" && <Link href="/creative-review/ascent">The Ascent <span aria-hidden="true">↗</span></Link>}
      </div>
    </nav>
  );
}

export function HeroActions({ direction }: { direction: "light" | "precision" }) {
  return (
    <div className={styles.actions}>
      <CrispButton href={site.requestAccessHref} className={styles.primary} event="hero_cta_click" eventProps={{ location: `creative_v2_${direction}` }}>
        Request access <span aria-hidden="true">↗</span>
      </CrispButton>
      <Link href="/creative-review/ascent" className={styles.secondary}>
        See how it works <span aria-hidden="true">↘</span>
      </Link>
    </div>
  );
}

export function LightGraphicAlpine() {
  return (
    <>
      <section className={styles.light}>
        <div className={styles.frame}>
          <div className={styles.lightMessage}>
            <p className={styles.signature}>{site.tagline}</p>
            <h1><span>Put brand</span> <span>intelligence</span> <span>to work.</span></h1>
            <p className={styles.lede}>CRISP brings what your brand knows into the work you publish. The editorial pilot connects research, brand-led drafts and human review in one workflow.</p>
            <HeroActions direction="light" />
          </div>
          <div className={styles.alpineFigure}>
            <div className={styles.summit} aria-hidden="true">
              <div
                className={styles.ridge}
                data-review-photography
                style={{ "--review-ridge": `url(${brand.ridgeline1536})` } as React.CSSProperties}
              />
            </div>
            <figure className={styles.alpineEvidence}>
              <figcaption><span>From brief to draft</span><span>Illustrative pilot workflow</span></figcaption>
              <div className={styles.contextSlip}>
                <span>Brand brief</span>
                <p>Plainspoken. Practical. One clear owner.</p>
              </div>
              <div className={styles.manuscript}>
                <p className={styles.artLabel}>Draft for editorial review</p>
                <h2>Project handovers that stick.</h2>
                <p>{example.brand}</p>
                <div className={styles.editorNote}><span>Review note</span><p>Check who owns each next action.</p></div>
              </div>
            </figure>
          </div>
        </div>
      </section>
      <ReviewLinks current="light" />
    </>
  );
}

export function PrecisionEditorial() {
  return (
    <>
      <section className={styles.precision}>
        <div className={styles.frame}>
          <div className={styles.precisionMessage}>
            <p className={styles.signature}>{site.tagline}</p>
            <h1><span>From brand knowledge</span> <span>to coordinated work.</span></h1>
            <p className={styles.lede}>Start with the editorial pilot. Give researchers, writers and reviewers a shared brand brief and bring a reviewed draft to your publishing team.</p>
            <HeroActions direction="precision" />
          </div>
          <figure className={styles.workbench}>
            <figcaption><span>The editorial workbench</span><span>Illustrative pilot workflow</span></figcaption>
            <div className={styles.workbenchInner}>
              <div className={styles.workbenchContext}>
                <p className={styles.artLabel}>Brand brief</p>
                <p>Write for operations teams.</p>
                <ul>
                  <li>Use plain language</li>
                  <li>Name a clear owner</li>
                </ul>
                <div className={styles.photoSample} data-review-photography aria-hidden="true" style={{ "--review-ridge": `url(${brand.ridgeline768})` } as React.CSSProperties} />
              </div>
              <div className={styles.workbenchDraft}>
                <p className={styles.artLabel}>Draft excerpt</p>
                <h2>A useful project handover</h2>
                <p>{example.brand}</p>
              </div>
              <div className={styles.workbenchReview}>
                <p className={styles.artLabel}>Human review</p>
                <strong>Who owns the next action?</strong>
                <p>Review the revision before it goes to the CMS as a draft.</p>
              </div>
            </div>
          </figure>
        </div>
      </section>
      <ReviewLinks current="precision" />
    </>
  );
}
