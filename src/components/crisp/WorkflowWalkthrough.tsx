"use client";

import proof from "../../../content/crisp-proof-presets.json";
import { trackEvent } from "@/lib/analytics";
import styles from "./WorkflowWalkthrough.module.css";

const example = proof.presets[0];

const stops = [
  { id: "brand-brain", name: "Brand Brain", title: "The author starts with the brand’s point of view.", label: "Illustrative brief", detail: example.brandContext.join(" · ") },
  { id: "research", name: "Research", title: "The brief tells the author what to find out.", label: "Illustrative research question", detail: "What must the incoming owner know before taking over a project?" },
  { id: "draft", name: "Brand-led draft", title: "The draft makes the next step explicit.", label: "Illustrative draft excerpt", detail: example.brand },
  { id: "review", name: "Human review", title: "An editor checks the decisions in the revision.", label: "Illustrative editorial note", detail: "Keep the unresolved risks in the opening. Name the owner of each next action." },
  { id: "handoff", name: "Draft delivery", title: "The CMS receives a draft in the Payload pilot.", label: "Illustrative handoff", detail: "Editorial review → exact revision → Payload draft. Your team decides when to publish in the CMS." },
] as const;

export function WorkflowWalkthrough({ page = "/" }: { page?: "/" | "/demo" }) {
  return (
    <section id="workflow-demo" className={styles.demo} aria-labelledby="workflow-demo-title">
      <div className={`crisp-container ${styles.layout}`}>
        <div className={styles.intro}>
          <h2 id="workflow-demo-title" className="crisp-h2">See the work take shape.</h2>
          <p className="crisp-body">Open each step to follow a project handover through the editorial pilot.</p>
        </div>
        <div className={styles.steps}>
          {stops.map((stop, index) => (
            <details key={stop.id} name="crisp-workflow" open={index === 0}>
              <summary onClick={(event) => {
                if (event.currentTarget.closest("details")?.open) return;
                trackEvent("demo_engagement", { page, location: stop.id });
                trackEvent("capability_explored", { page, location: stop.id });
              }}>
                {stop.name}
              </summary>
              <div className={styles.step}>
                <h3>{stop.title}</h3>
                <figure>
                  <figcaption>{stop.label}</figcaption>
                  <p>{stop.detail}</p>
                </figure>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
