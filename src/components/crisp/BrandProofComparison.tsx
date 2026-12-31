"use client";

import proofData from "../../../content/crisp-proof-presets.json";
import { SectionViewEvent } from "./SectionViewEvent";
import { Tabs } from "./Tabs";
import { trackEvent } from "@/lib/analytics";

export function BrandProofComparison({ analyticsPage = "/" }: { analyticsPage?: string }) {
  return (
    <section id="proof" aria-labelledby="proof-heading" className="scroll-mt-20 bg-[var(--color-snow)] py-[var(--section-space)]">
      <SectionViewEvent event="proof_view" page={analyticsPage} />
      <div className="crisp-container">
        <div className="crisp-split-head">
          <h2 id="proof-heading" className="crisp-h2">What a draft gains from knowing you.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Both drafts answer the same brief and both read well. The second also had the facts a new employee would take months to learn, and it leads somewhere the business wants to go.</p>
        </div>
        <Tabs id="proof" label="Choose a business" className="proof-tabs mt-6 md:mt-8" onSelect={(preset) => trackEvent("proof_preset_selected", { page: analyticsPage, preset })}
          items={proofData.presets.map((preset) => ({
            id: preset.id, label: preset.label, content: (
              <div className="proof-panel">
                <div className="proof-input">
                  <div><h3>What the business wants</h3><p data-beat="lead" className="proof-stake">{preset.stake}</p><h3>The brief, given to both</h3><p data-beat="lead">“{preset.brief}”</p></div>
                  <div><h3>What Brand Brain would add</h3><ul data-beat="support">{preset.brandContext.map((rule) => <li key={rule}>{rule}</li>)}</ul></div>
                </div>
                <div className="proof-outputs" aria-describedby="proof-disclosure">
                  <article><h3>From the brief alone</h3><p data-beat="support">{preset.generic}</p></article>
                  <article data-brand-output><h3>With what the business knows</h3><p data-beat="draft">{preset.brand}</p>
                    <ul data-beat="late" className="proof-why" aria-label="What changed">{preset.difference.map((reason) => <li key={reason}>{reason}</li>)}</ul>
                  </article>
                </div>
              </div>
            ),
          }))} />
        <p id="proof-disclosure" className="mt-4 text-sm text-[var(--color-muted)]">{proofData.disclosure}</p>
      </div>
    </section>
  );
}
