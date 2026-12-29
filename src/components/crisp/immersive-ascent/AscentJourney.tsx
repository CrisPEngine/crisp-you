import Link from "next/link";
import { site } from "@/config/site";
import { BrandMark } from "../BrandMark";
import { CrispButton } from "../Button";
import { AscentMotion } from "./AscentMotion";
import styles from "./AscentJourney.module.css";

const scenes = [
  {
    id: "valley", place: "Valley", title: "Work from what your brand knows.",
    description: "Give writers the same audience, voice and rules before the first draft.",
    proof: "Example brief · Write for an operations team. Use plain language and name the person responsible.",
    path: "M 48 80 L 54 73 L 52 68 L 67 60 L 62 54 L 73 42 L 78 28",
    foreground: "0 100%, 100% 100%, 100% 91%, 83% 83%, 64% 89%, 45% 86%, 25% 92%, 0 96%",
  },
  {
    id: "approach", place: "Foothills", title: "Give research a question to answer.",
    description: "Start with what the reader needs to know. Keep the sources in view as the draft takes shape.",
    proof: "Example research question · What must the incoming owner know before taking over a project?",
    path: "M 46 84 L 57 75 L 54 69 L 64 60 L 62 57 L 81 39",
    foreground: "0 100%, 100% 100%, 100% 94%, 80% 86%, 60% 87%, 36% 92%, 14% 86%, 0 90%",
  },
  {
    id: "ridge", place: "Ridge", title: "Make the draft worth reviewing.",
    description: "Bring the brand brief into the writing, then have an editor check the exact revision.",
    proof: "Example review note · Name the owner of each next action. Put the unresolved risks near the top.",
    path: "M 38 88 L 52 73 L 61 63 L 64 65 L 70 54 L 75 48 L 83 30",
    foreground: "0 100%, 100% 100%, 100% 88%, 82% 81%, 61% 83%, 40% 89%, 19% 90%, 0 96%",
  },
  {
    id: "traverse", place: "Saddle", title: "Hand off the reviewed revision.",
    description: "In the Payload pilot, send the reviewed work to your CMS as a draft. Your publishing team controls the next step.",
    proof: "Pilot handoff · Brand brief → reviewed revision → Payload draft",
    path: "M 70 83 L 76 70 L 75 62 L 70 53 L 64 52 L 58 50 L 50 45 L 45 43",
    foreground: "0 100%, 100% 100%, 100% 79%, 88% 76%, 72% 89%, 52% 94%, 28% 95%, 0 99%",
  },
  {
    id: "summit", place: "Summit", title: "Reach further with what your team knows.",
    description: "Start with one editorial workflow. Bring your team’s knowledge into the work and keep people in control of what goes live.",
    path: "M 49 84 L 57 73 L 61 74 L 65 68 L 71 69 L 77 57",
    foreground: "0 100%, 100% 100%, 100% 80%, 86% 84%, 71% 82%, 51% 93%, 26% 96%, 0 97%",
  },
] as const;

function imageUrl(id: typeof scenes[number]["id"], crop: "wide" | "portrait") {
  return `/brand/imagery/ascent/sequence/${id}-${crop}.webp`;
}

export function AscentJourney() {
  const stage = (
    <div className={styles.stage} data-ascent-landscape aria-hidden="true">
      {scenes.map((scene) => (
        <div key={scene.id} className={styles.shot} data-ascent-perspective={scene.id} data-wide={imageUrl(scene.id, "wide")} data-portrait={imageUrl(scene.id, "portrait")}
          style={{ "--edge": `polygon(${scene.foreground})` } as React.CSSProperties}>
          <div className={styles.far} />
          <div className={styles.massif} />
          <svg className={styles.route} viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
            <path d={scene.path} className={styles.guide} />
            <path d={scene.path} pathLength="1" className={styles.ink} />
          </svg>
          <div className={styles.near} />
        </div>
      ))}
    </div>
  );

  return (
    <section id="the-ascent" className={styles.journey} aria-labelledby="journey-title">
      <header className={`crisp-container ${styles.intro}`}>
        <div>
          <h2 id="journey-title" className="crisp-h2">The Ascent</h2>
          <p className="crisp-body">Follow one editorial handover from a brand brief to a reviewed CMS draft.</p>
        </div>
        <div className={styles.exits}>
          <Link href="/demo" className="crisp-arrow-link">Go to the demo <span aria-hidden="true">↗</span></Link>
          <a href="#pilot-access" className="crisp-arrow-link">Skip to pilot access <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      <AscentMotion landscape={stage} className={styles.track}>
        {scenes.map((scene) => (
          <section key={scene.id} id={`journey-${scene.id}`} className={styles.chapter} data-ascent-chapter aria-labelledby={`journey-${scene.id}-title`}>
            <picture className={styles.still}>
              <source media="(max-width: 820px)" srcSet={imageUrl(scene.id, "portrait")} />
              {/* This pre-sized photograph also serves the static and no-JavaScript story. */}
              <img src={imageUrl(scene.id, "wide")} width="1536" height="1024" alt="" loading="lazy" decoding="async" />
            </picture>
            <div className={`crisp-container ${styles.sceneCopy}`}>
              <div className={styles.copy}>
                {scene.id === "summit" && <BrandMark variant="monogram" tone="obsidian" decorative className={styles.mark} />}
                <p className={styles.place}>{scene.place}</p>
                <h3 id={`journey-${scene.id}-title`}>{scene.title}</h3>
                <p>{scene.description}</p>
                {"proof" in scene && <p className={styles.artifact}>{scene.proof}</p>}
                {scene.id === "summit" && <CrispButton href={site.requestAccessHref} className="mt-4" event="hero_cta_click" eventProps={{ location: "journey_summit" }}>Request access <span aria-hidden="true">↗</span></CrispButton>}
              </div>
            </div>
          </section>
        ))}
      </AscentMotion>
    </section>
  );
}
