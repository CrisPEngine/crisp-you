import Link from "next/link";
import { SectionViewEvent } from "./SectionViewEvent";
import { StatusTag } from "./StatusTag";
import styles from "./StackArchitecture.module.css";

const knows = ["Services and offers", "Customers and goals", "Voice and rules", "Pages you’ve published"] as const;
const keeps = ["Your website and CMS", "Your social accounts", "The people who approve"] as const;
const intelligence = [
  ["Understands", "the business, from services to house rules"],
  ["Prioritises", "the next opportunity, with its reasons"],
  ["Coordinates", "research, drafting, checks and approval"],
  ["Verifies", "what was approved, sent and received"],
] as const;
export const destinations = [
  ["Payload CMS", "Pilot", "Approved work arrives as a draft"],
  ["MCP connection", "Pilot", "Permission-scoped access for approved assistants"],
  ["WordPress", "Planned", "Not available yet"],
  ["Webflow", "Planned", "Not available yet"],
] as const;

export function StackArchitecture({ page = "/", heading = "Keep the tools you’ve chosen." }: { page?: string; heading?: string }) {
  return (
    <section id="workflow" className={styles.section} aria-labelledby="stack-title">
      <SectionViewEvent event="handoff_view" page={page} />
      <div className="crisp-container">
        <div className={styles.head}>
          <h2 id="stack-title" className="crisp-h2">{heading}</h2>
          <p className="crisp-body">Your website, CMS and social accounts stay where they are. CRISP adds the layer they don’t have: one that knows the business, works out what should happen next and coordinates it.</p>
        </div>
        <div className={styles.diagram}>
          <div className={styles.side}>
            <h3>What your business knows</h3>
            <ul>{knows.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>What you keep</h3>
            <ul>{keeps.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className={styles.core}>
            <h3>CRISP, the intelligence between them</h3>
            <dl>{intelligence.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
          </div>
          <div className={styles.side}>
            <h3>Where work goes</h3>
            <ul className={styles.destinations}>
              {destinations.map(([name, status, detail]) => (
                <li key={name} data-planned={status === "Planned" || undefined}>
                  <strong>{name}</strong><StatusTag status={status} /><span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.gate}><strong>Nothing passes without a person.</strong> <span>Someone on your team approves the exact version, and your editor decides when it goes live.</span></p>
        </div>
        <p className={styles.links}>
          {page !== "/integrations" && <Link href="/integrations" className="crisp-arrow-link">Explore integrations</Link>}
          <Link href="/trust" className="crisp-arrow-link">See how control works</Link>
        </p>
      </div>
    </section>
  );
}
