import { BrandMark } from "../BrandMark";
import { CrispButton } from "../Button";
import { site } from "@/config/site";
import { example, ReviewLinks } from "./CreativeHeroes";
import { AscentStage } from "./AscentStage";
import styles from "./Ascent.module.css";

const chapters = [
  {
    id: "understand",
    name: "Understand",
    title: "Start with what your brand knows.",
    description: "Give every draft a point of view. Carry the audience, voice and boundaries from a shared brief into the work.",
  },
  {
    id: "orchestrate",
    name: "Orchestrate",
    title: "Give the team something worth reviewing.",
    description: "Bring research into the draft. An editor checks the decisions and wording in the specific revision before any handoff.",
  },
  {
    id: "activate",
    name: "Activate",
    title: "Send the draft. Keep the decision.",
    description: "In the Payload pilot, the reviewed work goes to the CMS as a draft. Your publishing team decides when it goes live.",
  },
] as const;

function SceneLabel({ name }: { name: string }) {
  return <header className={styles.sceneLabel}><span>{name}</span><span>Illustrative pilot workflow</span></header>;
}

const scenes = [
  <div key="context" className={styles.contextScene}>
    <SceneLabel name="Brand context" />
    <div className={styles.brief}>
      <p className={styles.label}>The assignment</p>
      <h3>Improve project handovers.</h3>
      <dl>
        <div><dt>Audience</dt><dd>Operations teams</dd></div>
        <div><dt>Voice</dt><dd>Plainspoken and practical</dd></div>
        <div><dt>Boundary</dt><dd>Skip inflated claims</dd></div>
      </dl>
    </div>
  </div>,
  <div key="editorial" className={styles.editorialScene}>
    <SceneLabel name="Research and review" />
    <div className={styles.researchSlip}>
      <span className={styles.label}>Research prompt</span>
      <span>What must the incoming owner know?</span>
    </div>
    <div className={styles.reviewPaper}>
      <p className={styles.label}>Draft for review</p>
      <h3>A useful project handover</h3>
      <p>{example.brand}</p>
      <p className={styles.annotation}>Editor checks who owns each next action.</p>
    </div>
  </div>,
  <div key="handoff" className={styles.handoffScene}>
    <SceneLabel name="Controlled handoff" />
    <div className={styles.transfer}>
      <div className={styles.source}>
        <p className={styles.label}>Human approval</p>
        <h3>Reviewed revision</h3>
      </div>
      <span className={styles.arrow} aria-hidden="true">↘</span>
      <div className={styles.destination}>
        <p className={styles.label}>Payload CMS · Pilot</p>
        <h3>Draft</h3>
      </div>
    </div>
    <p className={styles.publication}>Publication remains a separate action in your CMS.</p>
  </div>,
];

export function Ascent() {
  return (
    <>
      <div className={styles.ascent}>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>{site.tagline}</p>
            <h1>The Ascent</h1>
            <p className={styles.introCopy}>Follow one editorial brief from brand context to a reviewed CMS draft.</p>
          </div>
          <nav className={styles.chapterNav} aria-label="Ascent chapters">
            {chapters.map((chapter, index) => (
              <a key={chapter.id} href={`#${chapter.id}`}>
                <span aria-hidden="true">0{index + 1}</span>{chapter.name}<span aria-hidden="true">↘</span>
              </a>
            ))}
          </nav>
        </header>
        <AscentStage scenes={scenes}>
          {chapters.map((chapter, index) => (
            <section key={chapter.id} id={chapter.id} data-ascent-chapter={index} className={styles.chapter} aria-labelledby={`${chapter.id}-heading`}>
              <p className={styles.chapterName}><span aria-hidden="true">0{index + 1} /</span> {chapter.name}</p>
              <h2 id={`${chapter.id}-heading`}>{chapter.title}</h2>
              <p>{chapter.description}</p>
              <div className={styles.inlineScene}>{scenes[index]}</div>
            </section>
          ))}
        </AscentStage>
        <div className={styles.outro}>
          <BrandMark variant="monogram" tone="obsidian" decorative className={styles.outroMark} />
          <p>Bring your own brief to the pilot.</p>
          <CrispButton href={site.requestAccessHref} event="hero_cta_click" eventProps={{ location: "creative_v2_ascent" }}>Request access <span aria-hidden="true">↗</span></CrispButton>
        </div>
      </div>
      <ReviewLinks current="ascent" />
    </>
  );
}
