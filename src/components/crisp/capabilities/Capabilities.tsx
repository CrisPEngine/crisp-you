"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import styles from "./Capabilities.module.css";

const img = (name: string) => `/brand/imagery/ascent/sequence/${name}-wide.webp`;

/** One fact, followed through everything it affects. */
function OneRule() {
  return (
    <div className={styles.sheet}>
      <p className={styles.caption}>One rule, everywhere it applies <span>Illustrative</span></p>
      <p className={styles.rule}>Never quote a price before a survey</p>
      <dl>
        <div><dt>Recommendation</dt><dd>Explain what affects the cost, not what it costs</dd></div>
        <div><dt>Article</dt><dd>“What moves the price”, with no figures</dd></div>
        <div><dt>Search listing</dt><dd>Promises a plan, not a quote</dd></div>
        <div><dt>Review</dt><dd>Checked again before anyone approves</dd></div>
      </dl>
    </div>
  );
}

/** The same questions, asked of a good idea and a popular one. */
function TwoIdeas() {
  const rows = [["Do you sell it?", "Yes", "No"], ["Do customers need help?", "Yes, inferred", "Yes, inferred"], ["Does your site cover it?", "Not yet", "Not yet"]];
  return (
    <div className={styles.sheet}>
      <p className={styles.caption}>Two ideas, the same questions <span>Illustrative</span></p>
      <table>
        <thead><tr><td /><th scope="col">Kitchen budget guide</th><th scope="col">Loft conversion guide</th></tr></thead>
        <tbody>{rows.map(([q, a, b]) => <tr key={q}><th scope="row">{q}</th><td>{a}</td><td data-no={b === "No" || undefined}>{b}</td></tr>)}</tbody>
        <tfoot><tr><th scope="row">So</th><td><strong className={styles.yes}>Recommended</strong></td><td>Set aside</td></tr></tfoot>
      </table>
    </div>
  );
}

/** Every handover, and who holds the work at each one. */
function WhoHasIt() {
  const rows = [["Research gathered", "CRISP", "Done"], ["Sources reviewed", "Your team", "Done"], ["Article and search details drafted", "CRISP", "Done"], ["Approve revision 2", "Your team", "Your turn"], ["Send the draft to the CMS", "CRISP", "After approval"]];
  return (
    <div className={styles.sheet}>
      <p className={styles.caption}>Kitchen budget guide <span>Illustrative</span></p>
      <ol>{rows.map(([what, who, state]) => <li key={what} data-now={state === "Your turn" || undefined}><strong>{what}</strong><span>{who}</span><em>{state}</em></li>)}</ol>
    </div>
  );
}

const items = [
  {
    id: "brand", name: "Brand intelligence", image: img("approach"), position: "78% 40%", Visual: OneRule,
    question: "Does it know our business?",
    text: "Brand Brain holds what you sell, who you serve, how you sound and what you’ll never say. It isn’t a document people forget to open. Each recommendation, draft and check reads from it, so when a fact changes, new work starts from the corrected version.",
    link: ["/features/brand-profile", "Explore Brand Brain"],
  },
  {
    id: "discovery", name: "Opportunity discovery", image: img("ridge"), position: "76% 30%", Visual: TwoIdeas,
    question: "Will it find the right work?",
    text: "The Idea Engine looks for gaps between what customers need, what you offer and what you’ve already published. It judges ideas by whether they’d bring you business you want, which is why a popular topic can still be set aside.",
    link: ["/product#idea-engine", "See how ideas are judged"],
  },
  {
    id: "orchestration", name: "Orchestration", image: img("traverse"), position: "34% 40%", Visual: WhoHasIt,
    question: "Who keeps it moving?",
    text: "One article involves research, drafting, search details, checks, approval and delivery. CRISP runs that sequence, passes the work on and waits where your workflow needs a person. You can see whose turn it is without asking around.",
    link: ["/how-it-works", "See who does what"],
  },
] as const;

/** Three panels, one always open. The photograph moves from the approach to the ridge as the work does. */
export function Capabilities() {
  const [open, setOpen] = useState(0);
  return (
    <section id="platform" data-crisp-theme="mineral" className={styles.section} aria-labelledby="platform-title">
      <div className="crisp-container">
        <div className={styles.head}>
          <h2 id="platform-title" className="crisp-h2">The intelligence between knowing and doing.</h2>
          <p className="crisp-body">CRISP connects what your business knows to the work its marketing needs next. Three things make that possible.</p>
        </div>
        <div className={styles.row} data-open={open}>
          {items.map(({ id, name, question, text, link, image, position, Visual }, index) => {
            const on = index === open;
            return (
              <div key={id} className={styles.panel} data-on={on || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="" width="1536" height="1024" loading="lazy" decoding="async" style={{ objectPosition: position }} />
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`platform-${id}`}
                    onClick={() => { setOpen(index); trackEvent("capability_explored", { page: "/", location: `platform_${id}` }); }}>
                    <span>{name}</span><small>{question}</small><i aria-hidden="true" />
                  </button>
                </h3>
                <div id={`platform-${id}`} className={styles.body}>
                  <div className={styles.inner}>
                    <div className={styles.text}>
                      <p>{text}</p>
                      <Link href={link[0]} className="crisp-arrow-link">{link[1]}</Link>
                    </div>
                    <Visual />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
