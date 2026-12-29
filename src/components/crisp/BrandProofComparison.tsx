"use client";

import { useEffect, useRef, useState } from "react";
import proofData from "../../../content/crisp-proof-presets.json";
import { site, cta } from "@/config/site";
import { useConsent } from "./ConsentProvider";
import { trackEvent } from "@/lib/analytics";
import { CrispButton } from "./Button";

export function BrandProofComparison({ analyticsPage = "/" }: { analyticsPage?: string }) {
  const presets = proofData.presets;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sectionRef = useRef<HTMLElement>(null);

  const activePreset = presets[activeIndex];

  const { consent } = useConsent();

  useEffect(() => {
    if (consent !== "accepted") return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          trackEvent("proof_view", { page: analyticsPage }, { onceKey: `proof_view:${analyticsPage}` });
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [analyticsPage, consent]);

  const selectPreset = (index: number) => {
    setActiveIndex(index);
    trackEvent("proof_preset_selected", {
      page: analyticsPage,
      preset: presets[index].id,
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % presets.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + presets.length) % presets.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = presets.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectPreset(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="proof" ref={sectionRef} aria-labelledby="proof-heading" className="scroll-mt-20 bg-[var(--color-snow)] py-16 md:py-24">
      <div className="crisp-container">
        <div className="grid items-end gap-4 md:grid-cols-[1.2fr_.8fr] md:gap-12">
          <h2 id="proof-heading" className="crisp-h2">Same brief.<br />Different draft.</h2>
          <p className="crisp-body max-w-[36ch] text-[var(--color-muted)]">Choose an industry to see what changes when the writer has a brand’s voice, audience and rules to work with.</p>
        </div>
        <div role="tablist" aria-label="Industry comparison presets" className="proof-tabs mt-8 md:mt-12">
          {presets.map((preset, index) => (
            <button
              key={preset.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={`proof-tab-${preset.id}`}
              role="tab"
              type="button"
              aria-selected={index === activeIndex}
              aria-controls={`proof-panel-${preset.id}`}
              tabIndex={index === activeIndex ? 0 : -1}
              onClick={() => selectPreset(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {preset.label}
            </button>
          ))}
        </div>
        {presets.map((preset, index) => (
          <div key={preset.id} id={`proof-panel-${preset.id}`} role="tabpanel" aria-labelledby={`proof-tab-${preset.id}`} tabIndex={0} hidden={index !== activeIndex}>
            {index === activeIndex && (
              <div className="proof-enter">
                <div className="proof-input">
                  <div><h3>Shared brief</h3><p>“{preset.brief}”</p></div>
                  <div><h3>Brand context added to the second draft</h3><ul>{preset.brandContext.map((rule) => <li key={rule}>{rule}</li>)}</ul></div>
                </div>
                <div className="proof-outputs" aria-describedby="proof-disclosure">
                  <article><h3>Generic LLM example</h3><p>{preset.generic}</p></article>
                  <article data-brand-output><h3>Brand-context example</h3><p>{preset.brand}</p></article>
                </div>
              </div>
            )}
          </div>
        ))}
        <p id="proof-disclosure" className="mt-4 text-sm text-[var(--color-muted)]">{proofData.disclosure}</p>
        <CrispButton href={site.requestAccessHref} variant="ghost" className="mt-4" event="proof_cta_click" eventProps={{ page: analyticsPage, preset: activePreset.id }}>
          {cta.primary} <span aria-hidden="true">↗</span>
        </CrispButton>
      </div>
    </section>
  );
}
