"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useConsent } from "./ConsentProvider";
import { trackEvent } from "@/lib/analytics";

const stages = [
  ["Brand context", "Bring your voice, audience and approved facts into the brief."],
  ["Research", "Gather references and keep them with the work."],
  ["Draft", "Shape a draft around the brief and source material."],
  ["Human review", "An editor approves the specific revision before delivery."],
  ["Destination handoff", "Send the approved revision to a supported CMS as a draft."],
] as const;

export function ControlledHandoff({ analyticsPage = "/" }: { analyticsPage?: string } = {}) {
  const sectionRef = useRef<HTMLElement>(null);

  const { consent } = useConsent();

  useEffect(() => {
    if (consent !== "accepted") return;
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      trackEvent("handoff_view", { page: analyticsPage }, { onceKey: `handoff_view:${analyticsPage}` });
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [analyticsPage, consent]);

  return (
    <section id="workflow" ref={sectionRef} data-crisp-theme="mineral" aria-labelledby="handoff-heading" className="bg-[var(--color-mineral)] py-16 text-[var(--color-alpine)] md:py-24">
      <div className="crisp-container grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
        <div>
          <h2 id="handoff-heading" className="crisp-h2 max-w-[12ch]">One workflow. Your team decides.</h2>
          <p className="crisp-body mt-5 max-w-[37ch] text-[var(--color-glacier)]">The CRISP pilot starts with editorial work. Payload draft handoff is in pilot, and your team controls publication in the CMS.</p>
          <Link href="/integrations" className="crisp-arrow-link mt-5 text-[var(--color-summit)]">Explore integrations <span aria-hidden="true">↗</span></Link>
        </div>
        <figure>
          <figcaption className="mb-4 text-sm text-[var(--color-glacier)]">Illustrative pilot workflow</figcaption>
          <ol className="crisp-handoff">
            {stages.map(([title, description]) => (
              <li key={title}><strong>{title}</strong><p>{description}</p></li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}
