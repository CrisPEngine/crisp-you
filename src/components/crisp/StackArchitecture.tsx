import Link from "next/link";
import { SectionViewEvent } from "./SectionViewEvent";
import { StatusTag } from "./StatusTag";
import styles from "./StackArchitecture.module.css";

const knows = ["Services and offers", "Customers and goals", "Brand voice and rules", "Existing content"] as const;
const keeps = ["Your website and CMS", "Your social accounts", "The people who approve"] as const;
const intelligence = [
  ["Understands", "what the business sells and who it serves"],
  ["Prioritises", "what’s worth doing next, with its reasons"],
  ["Prepares", "research, articles, search details and posts"],
  ["Reports back", "on what was approved, sent or held up"],
] as const;
export const destinations = [
  ["Payload CMS", "Pilot", "Approved work arrives as a draft"],
  ["MCP connection", "Pilot", "Permission-scoped access for approved assistants"],
  ["WordPress", "Planned", "Not available yet"],
  ["Webflow", "Planned", "Not available yet"],
] as const;

export function StackArchitecture({ page = "/", heading = "Keep your stack. Add the intelligence." }: { page?: string; heading?: string }) {
  return (
    <section id="workflow" className={styles.section} aria-labelledby="stack-title">
      <SectionViewEvent event="handoff_view" page={page} />
      <div className="crisp-container">
        <div className={styles.head}>
          <h2 id="stack-title" className="crisp-h2">{heading}</h2>
          <p className="crisp-body">Your tools hold the work. CRISP connects what your business knows to what your marketing should do next, without a new website or a new CMS.</p>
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
