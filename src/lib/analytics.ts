export type AnalyticsEvent =
  | "landing_view"
  /** The main button anywhere on the site. While the launch offer is open it reads “Get launch access”. */
  | "hero_cta_click"
  | "demo_view"
  | "demo_engagement"
  | "capability_explored"
  | "pricing_intent"
  | "integration_interest"
  | "proof_view"
  | "proof_preset_selected"
  | "proof_cta_click"
  | "handoff_view"
  | "integration_detail_view"
  | "pricing_view"
  | "access_request_start"
  | "access_request_email_open"
  | "access_request_submit"
  | "access_request_accepted"
  | "signin_click"
  /** A visitor chose a plan and left for the application. It doesn’t mean they registered or paid. */
  | "plan_selected"
  // Legacy event aliases kept for compatibility
  | "cce_start_free_click"
  | "cce_login_click"
  | "cce_pricing_cta_click"
  | "cce_contact_sales_click"
  | "cce_blog_cta_click"
  | "cce_feature_cta_click";

export type ConsentState = "accepted" | "rejected" | "unset";

const CONSENT_KEY = "crisp_consent_v1";
const firedOnce = new Set<string>();

/** Allowed non-PII payload properties per CONVERSION-STRATEGY.md */
export type AnalyticsPayload = {
  event_id?: string;
  page?: string;
  preset?: string;
  destination?: string;
  location?: string;
  source?: string;
  consent_state?: ConsentState;
  /** Public plan, offer and catalogue names. Never a price ID, an email address or an account. */
  plan?: string;
  offer?: string;
  catalogue?: string;
};

export function getStoredConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === "accepted" || val === "rejected") return val;
  } catch {
    // Storage unavailable
  }
  return "unset";
}

export function setStoredConsent(state: "accepted" | "rejected"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_KEY, state);
  } catch {
    // Storage unavailable
  }
}

function createEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  event: AnalyticsEvent,
  properties?: AnalyticsPayload,
  options?: { onceKey?: string },
) {
  if (typeof window === "undefined" || document.documentElement.dataset.hostedPreview === "true") return;

  const consent = getStoredConsent();
  if (consent !== "accepted") return;

  if (options?.onceKey) {
    if (firedOnce.has(options.onceKey)) return;
    firedOnce.add(options.onceKey);
  }

  const safePayload: Record<string, string> = {
    event_id: properties?.event_id ?? createEventId(),
    page: properties?.page ?? window.location.pathname,
    consent_state: consent,
  };
  if (properties?.preset) safePayload.preset = properties.preset;
  if (properties?.destination) safePayload.destination = properties.destination;
  if (properties?.location) safePayload.location = properties.location;
  if (properties?.source) safePayload.source = properties.source;
  if (properties?.plan) safePayload.plan = properties.plan;
  if (properties?.offer) safePayload.offer = properties.offer;
  if (properties?.catalogue) safePayload.catalogue = properties.catalogue;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, safePayload);
    }
    void import("@vercel/analytics").then(({ track }) => {
      if (getStoredConsent() === "accepted") track(event, safePayload);
    }).catch(() => { /* Optional analytics may be blocked by the browser. */ });
  } catch {
    if (process.env.NODE_ENV === "development") {
      console.debug("[crisp-analytics]", event, safePayload);
    }
  }
}
