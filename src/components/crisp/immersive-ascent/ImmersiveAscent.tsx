import Link from "next/link";
import { site } from "@/config/site";
import { BrandMark } from "../BrandMark";
import { BrandProofComparison } from "../BrandProofComparison";
import { CrispButton } from "../Button";
import proof from "../../../../content/crisp-proof-presets.json";
import { AscentMotion } from "./AscentMotion";
import { Landscape } from "./Landscape";
import styles from "./ImmersiveAscent.module.css";

const chapters = [
  { id: "beginning", name: "Beginning" },
  { id: "understand", name: "Understand" },
  { id: "orchestrate", name: "Orchestrate" },
  { id: "connect", name: "Connect" },
  { id: "summit", name: "Summit" },
] as const;
const handover = proof.presets[0];

function ChapterLabel({ index }: { index: number }) {
  return <p className={styles.chapterLabel}><span aria-hidden="true">0{index + 1} /</span> {chapters[index].name}</p>;
}

function Access({ location }: { location: "opening" | "summit" }) {
  return (
    <CrispButton href={site.requestAccessHref} className={styles.access} size="lg" event="hero_cta_click" eventProps={{ location: `immersive_ascent_${location}` }}>
      Request access <span aria-hidden="true">↗</span>
    </CrispButton>
  );
}

export function ImmersiveAscent() {
  return (
    <AscentMotion landscape={<Landscape />}>
      <section className={`${styles.chapter} ${styles.hero}`} id="beginning" data-ascent-chapter aria-labelledby="ascent-title">
        <div className={styles.frame}>
          <div className={styles.heroCopy}>
            <p className={styles.signature}>{site.tagline}</p>
            <h1 id="ascent-title"><span>Intelligence</span> <span>that takes</span> <span>you further.</span></h1>
            <p className={styles.lede}>CRISP is a marketing intelligence and orchestration platform. Bring brand knowledge, research and human review into one editorial workflow.</p>
            <div className={styles.actions}>
              <Access location="opening" />
              <a href="#understand" className={styles.secondary}>Explore the ascent <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <nav aria-label="Ascent chapters" className={styles.chapterNav}>
            {chapters.map((chapter, index) => (
              <a href={`#${chapter.id}`} key={chapter.id}>
                <span aria-hidden="true">0{index + 1}</span> {chapter.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.understand}`} id="understand" data-ascent-chapter aria-labelledby="understand-title">
        <div className={styles.frame}>
          <div className={styles.contextCopy}>
            <ChapterLabel index={1} />
            <h2 id="understand-title">Start with what your brand knows.</h2>
            <p>When the brief lives in one place and the voice in another, every prompt starts from scratch. CRISP’s Brand Brain pilot brings that context into the work.</p>
          </div>
          <figure className={styles.fieldNote}>
            <figcaption><span>Brand Brain</span><span>Illustrative pilot brief</span></figcaption>
            <h3>Improve project handovers.</h3>
            <dl>
              <div><dt>Audience</dt><dd>Operations teams</dd></div>
              <div><dt>Voice</dt><dd>Plainspoken and practical</dd></div>
              <div><dt>Boundary</dt><dd>Make ownership explicit</dd></div>
            </dl>
          </figure>
          <details className={styles.comparison}>
            <summary>Compare a generic and a brand-led draft</summary>
            <BrandProofComparison analyticsPage="/creative-review/immersive-ascent" />
          </details>
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.orchestrate}`} id="orchestrate" data-ascent-chapter aria-labelledby="orchestrate-title">
        <div className={styles.frame}>
          <div className={styles.editorialCopy}>
            <ChapterLabel index={2} />
            <h2 id="orchestrate-title">Turn knowledge into coordinated work.</h2>
            <p>A research question carries the brief into a draft. An editor refines the wording and reviews that revision before handoff.</p>
          </div>
          <figure className={styles.manuscript}>
            <figcaption><span>Editorial workflow</span><span>Illustrative pilot draft</span></figcaption>
            <p className={styles.research}><strong>Research prompt</strong> What must the incoming owner know?</p>
            <div className={styles.draft}>
              <h3>A useful project handover</h3>
              <p>{handover.brand}</p>
              <p className={styles.annotation}>Review note · Check who owns each next action.</p>
            </div>
          </figure>
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.connect}`} id="connect" data-ascent-chapter aria-labelledby="connect-title">
        <div className={styles.frame}>
          <div className={styles.connectCopy}>
            <ChapterLabel index={3} />
            <h2 id="connect-title">Work with the stack you have.</h2>
            <p>Carry business knowledge through an AI-assisted draft and human review. In the Payload pilot, the reviewed revision arrives in the CMS as a draft.</p>
          </div>
          <figure className={styles.handoff}>
            <figcaption>Illustrative Payload pilot handoff</figcaption>
            <ol>
              <li><strong>Brand brief</strong><span>Context for the draft</span></li>
              <li><strong>Human review</strong><span>Approval of this revision</span></li>
              <li><strong>Payload CMS</strong><span>Draft delivery</span></li>
            </ol>
            <p>Publication remains a separate CMS action.</p>
          </figure>
          <Link href="/integrations" className={styles.secondary}>See integration status <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.summit}`} id="summit" data-ascent-chapter aria-labelledby="summit-title">
        <div className={styles.frame}>
          <div className={styles.summitCopy}>
            <BrandMark variant="monogram" tone="obsidian" decorative className={styles.summitMark} />
            <ChapterLabel index={4} />
            <h2 id="summit-title">Reach further.</h2>
            <p>Bring the knowledge your business already has into the work your team does next. Start with the CRISP editorial pilot.</p>
            <div className={styles.actions}>
              <Access location="summit" />
              <Link href="/product" className={styles.secondary}>Explore the product <span aria-hidden="true">↗</span></Link>
            </div>
            <Link href="/use-cases" className={styles.useCases}>Find your use case <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </AscentMotion>
  );
}
