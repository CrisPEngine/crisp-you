"use client";

import { useEffect } from "react";
import { useConsent } from "./ConsentProvider";
import { trackEvent, type AnalyticsEvent, type AnalyticsPayload } from "@/lib/analytics";

export function PageViewTracker({
  event,
  props,
}: {
  event: AnalyticsEvent;
  props?: AnalyticsPayload;
}) {
  const { consent } = useConsent();
  useEffect(() => {
    if (consent !== "accepted") return;
    trackEvent(event, props, { onceKey: `${event}:${props?.page ?? "root"}` });
  }, [consent, event, props]);

  return null;
}
