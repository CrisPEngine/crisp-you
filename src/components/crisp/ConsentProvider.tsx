"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Link from "next/link";
import { toast } from "./Toaster";
import {
  getStoredConsent,
  setStoredConsent,
  type ConsentState,
} from "@/lib/analytics";
import { selling } from "@/config/commercial";
import { forgetAttribution, keepAttribution, noteArrival, publicAddress } from "@/lib/attribution";

type ConsentContextValue = {
  consent: ConsentState;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  openPreferences: () => void;
  /** False until the stored choice has been read. */
  ready: boolean;
};

const ConsentContext = createContext<ConsentContextValue>({
  consent: "unset",
  acceptAll: () => {},
  rejectNonEssential: () => {},
  openPreferences: () => {},
  ready: false,
});

export function useConsent() {
  return useContext(ConsentContext);
}

/** Both choices carry equal weight. */
const consentButton = "min-h-11 flex-1 whitespace-nowrap rounded-[4px] border border-[#A8B9C4]/60 px-4 font-display text-sm font-semibold text-[#F5F4ED] transition-[color,background-color,scale] duration-150 hover:bg-[#F5F4ED] hover:text-[#172522] active:scale-[var(--press-scale)] active:bg-[#D4F53C] active:text-[#172522] sm:flex-none";

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function ConsentProvider({
  children,
  gaMeasurementId,
  analyticsEnabled = true,
}: {
  children: React.ReactNode;
  gaMeasurementId?: string;
  analyticsEnabled?: boolean;
}) {
  const mounted = useIsMounted();
  const [consent, setConsent] = useState<ConsentState>(() => getStoredConsent());
  const [measuring, setMeasuring] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const preferenceButton = useRef<HTMLElement | null>(null);
  const essentialButton = useRef<HTMLButtonElement>(null);
  const notice = useRef<HTMLElement>(null);

  const closePreferences = useCallback(() => {
    setDrawerOpen(false);
    preferenceButton.current?.focus();
    preferenceButton.current = null;
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    essentialButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePreferences();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closePreferences, drawerOpen]);

  // Sync from storage once on client mount if SSR initialized to "unset"
  useEffect(() => {
    const stored = getStoredConsent();
    if (stored !== consent) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsent(stored);
    }
  }, [consent]);

  // Analytics tools read the page address themselves, so it’s cleaned before any of them load.
  useEffect(() => {
    noteArrival();
    if (consent !== "accepted") return;
    keepAttribution();
    const clean = publicAddress(window.location.href);
    if (clean !== window.location.href) window.history.replaceState(window.history.state, "", clean);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMeasuring(true);
  }, [consent]);

  const acceptAll = useCallback(() => {
    setStoredConsent("accepted");
    if (gaMeasurementId) Object.assign(window, { [`ga-disable-${gaMeasurementId}`]: false });
    setConsent("accepted");
    toast("Saved. Analytics are on.");
    closePreferences();
  }, [closePreferences, gaMeasurementId]);

  const rejectNonEssential = useCallback(() => {
    setStoredConsent("rejected");
    forgetAttribution();
    if (gaMeasurementId) Object.assign(window, { [`ga-disable-${gaMeasurementId}`]: true });
    setConsent("rejected");
    toast("Saved. Only essential storage is used.");
    closePreferences();
  }, [closePreferences, gaMeasurementId]);

  const openPreferences = useCallback(() => {
    preferenceButton.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setDrawerOpen(true);
  }, []);

  // The first question sits in the page (ConsentNotice). Only a visitor who opens their preferences sees this panel.
  const showBanner = mounted && drawerOpen;

  // The page reads the notice’s height, so nothing it needs sits underneath: the Ascent’s step links move up by this much.
  useEffect(() => {
    const element = notice.current, root = document.documentElement;
    if (!showBanner || !element) return;
    const measure = () => root.style.setProperty("--notice-size", `${element.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => { observer.disconnect(); root.style.removeProperty("--notice-size"); };
  }, [showBanner]);

  return (
    <ConsentContext.Provider
      value={{ consent, acceptAll, rejectNonEssential, openPreferences, ready: mounted }}
    >
      {children}

      {/* Non-essential analytics only mount after explicit consent */}
      {analyticsEnabled && mounted && measuring && consent === "accepted" ? (
        <>
          <Analytics beforeSend={(event) => getStoredConsent() === "accepted" ? event : null} />
          <SpeedInsights beforeSend={(event) => getStoredConsent() === "accepted" ? event : null} />
          {gaMeasurementId ? <GoogleAnalytics gaId={gaMeasurementId} /> : null}
        </>
      ) : null}

      {showBanner ? (
        <>
          {/* Keeps the end of the page reachable above the notice. */}
          <div aria-hidden="true" className="h-[var(--notice-size,6rem)] bg-[#172522]" />
          <aside
            ref={notice}
            data-consent=""
            aria-label="Cookie preferences"
            role="region"
            className="crisp-notice fixed inset-x-0 bottom-0 z-50 border-t border-[#35483F] bg-[#172522] text-[#F5F4ED]"
          >
            <div className="crisp-container flex flex-col gap-1.5 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              {question()}
              <div className="flex items-center gap-2">
                <button type="button" ref={essentialButton} onClick={rejectNonEssential} className={consentButton}>Essential only</button>
                <button type="button" onClick={acceptAll} className={consentButton}>Accept analytics</button>
                {drawerOpen && consent !== "unset" ? (
                  <button type="button" onClick={closePreferences} aria-label="Close cookie preferences" className="min-h-11 px-3 font-display text-sm font-semibold text-[#A8B9C4] hover:text-[#F5F4ED]">Close</button>
                ) : null}
              </div>
            </div>
          </aside>
        </>
      ) : null}
    </ConsentContext.Provider>
  );
}

const question = () => (
  <p className="text-sm leading-5 text-[#A8B9C4]">
    <strong className="text-[#F5F4ED]">{selling ? "Optional analytics and campaign measurement?" : "Allow optional analytics?"}</strong> <span className="max-sm:sr-only">{selling ? "They show us how the site is used and what brought you here." : "They show us how the site is used."}</span>{" "}
    <Link href="/cookies" className="text-[#D4F53C] underline underline-offset-2 hover:text-[#F5F4ED]">Cookies<span className="max-sm:sr-only"> Policy</span></Link>
  </p>
);

/**
 * The first question, in the flow of the page under the header. It takes its own space, so it can never cover a
 * price or a button, and it scrolls away. Optional analytics stay off until someone accepts.
 */
export function ConsentNotice() {
  const { consent, ready, acceptAll, rejectNonEssential } = useConsent();
  if (ready && consent !== "unset") return null;
  return (
    <aside data-consent="" aria-label="Cookie choices" role="region" className="crisp-consent bg-[#172522] text-[#F5F4ED]">
      <div className="crisp-container flex flex-col gap-1.5 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        {question()}
        <div className="flex items-center gap-2">
          <button type="button" onClick={rejectNonEssential} className={consentButton}>Essential only</button>
          <button type="button" onClick={acceptAll} className={consentButton}>Accept analytics</button>
        </div>
      </div>
    </aside>
  );
}

export function CookiePreferencesTrigger({
  className,
  label = "Cookie preferences",
}: {
  className?: string;
  label?: string;
}) {
  const { openPreferences } = useConsent();
  return (
    <button type="button" onClick={openPreferences} className={className}>
      {label}
    </button>
  );
}
