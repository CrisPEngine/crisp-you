import { capturesVisible, evidenceRecord, firstPartyRecords } from "@/content/product-evidence";
import { EvidenceImage } from "./EvidenceImage";
import styles from "./FirstPartyRecord.module.css";

/** Genuine records from our own workspace, kept apart from the representative story. */
export function FirstPartyRecord() {
  const images = capturesVisible();
  return (
    <section id="first-party" className={styles.section} data-crisp-theme="mineral" aria-labelledby="first-party-title">
      <div className="crisp-container">
        <div className={styles.head}>
          <h2 id="first-party-title" className="crisp-h2">What we’ve recorded so far.</h2>
          <p className="crisp-body">We use CRISP on Folian, our own writing app. These are two separate articles from that workspace on {evidenceRecord.recordedLabel}. They aren’t one finished journey, and Folian isn’t a customer.</p>
        </div>
        <ul className={styles.records}>
          {firstPartyRecords.map((record) => (
            <li key={record.article}>
              <h3>{record.outcome}</h3>
              <p className={styles.article}>“{record.article}”</p>
              <p>{record.summary}</p>
              <dl>{record.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              {images && record.captures.map((capture) => (
                <figure key={capture.caption}><EvidenceImage capture={capture} narrowOnly /><figcaption>{capture.caption}</figcaption></figure>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
