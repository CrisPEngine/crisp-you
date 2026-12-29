"use client";

import { useEffect, useRef } from "react";
import { CrispButton } from "./Button";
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
    <section id="workflow" ref={sectionRef} aria-labelledby="handoff-heading" className="scroll-mt-20 bg-[var(--color-snow)] py-[var(--section-space)]">
      <div className="crisp-container">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="handoff-heading" className="crisp-h2">Work with the tools you already use.</h2>
            <p className="crisp-body mt-3 max-w-[53ch] text-[var(--color-muted)]">The Payload pilot connects a reviewed CRISP revision to your CMS. Your editors stay in control of publication.</p>
          </div>
          <CrispButton href="/integrations" variant="ghost" className="-ml-2" event="integration_interest" eventProps={{ page: analyticsPage, location: "handoff" }}>Explore integrations <span aria-hidden="true">↗</span></CrispButton>
        </div>
        <figure className="mt-7 md:mt-9">
          <figcaption className="mb-2 text-sm text-[var(--color-muted)]">Editorial pilot workflow</figcaption>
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
