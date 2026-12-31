"use client";

import { trackEvent } from "@/lib/analytics";
import { sectorNote, sectors } from "@/content/sectors";
import { Tabs } from "./Tabs";
import styles from "./Sectors.module.css";

/** What goes in, what CRISP would suggest and a sample of what comes out, for several kinds of business. */
export function Sectors({ page }: { page: string }) {
  return (
    <>
      <Tabs id="sector" label="Choose a kind of business" className={`mt-6 ${styles.tabs}`} onSelect={(id) => trackEvent("capability_explored", { page, location: `sector_${id}` })}
        items={sectors.map(({ id, label, business, knows, suggests, why, piece, sample, also, limit }) => ({
          id, label, content: (
            <div className={styles.sector}>
              <div className={styles.input}><h3>What CRISP is told</h3><p data-beat="lead"><strong>{business}.</strong> {knows}</p></div>
              <div className={styles.idea}><h3>What it would suggest</h3><p data-beat="support" className={styles.title}>{suggests}</p><p data-beat="support">{why}</p></div>
              <div className={styles.output}><h3>What you’d get to review <span>Example</span></h3><p data-beat="tag" className={styles.piece}>{piece}, draft</p><blockquote data-beat="draft">{sample}</blockquote><p data-beat="late" className={styles.also}>Also: {also[0].toLowerCase() + also.slice(1)}.</p></div>
              <p className={styles.limit}><span data-beat="late">{limit}</span></p>
            </div>
          ),
        }))} />
      <p className="mt-3 text-sm text-[var(--color-muted)]">{sectorNote}</p>
    </>
  );
}
