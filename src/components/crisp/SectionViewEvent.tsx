"use client";

import { useEffect, useRef } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";
import { useConsent } from "./ConsentProvider";

/** Reports once when the section containing it is seen, and only with consent. */
export function SectionViewEvent({ event, page }: { event: AnalyticsEvent; page: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { consent } = useConsent();
  useEffect(() => {
    const section = ref.current?.closest("section");
    if (consent !== "accepted" || !section || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      trackEvent(event, { page }, { onceKey: `${event}:${page}` });
      observer.disconnect();
    }, { threshold: .15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [consent, event, page]);
  return <span ref={ref} hidden />;
}
