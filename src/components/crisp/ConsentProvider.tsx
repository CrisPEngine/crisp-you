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
import {
  getStoredConsent,
  setStoredConsent,
  type ConsentState,
} from "@/lib/analytics";

type ConsentContextValue = {
  consent: ConsentState;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  openPreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue>({
  consent: "unset",
  acceptAll: () => {},
  rejectNonEssential: () => {},
  openPreferences: () => {},
});

export function useConsent() {
  return useContext(ConsentContext);
}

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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const preferenceButton = useRef<HTMLElement | null>(null);
  const essentialButton = useRef<HTMLButtonElement>(null);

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

  const acceptAll = useCallback(() => {
    setStoredConsent("accepted");
    if (gaMeasurementId) Object.assign(window, { [`ga-disable-${gaMeasurementId}`]: false });
    setConsent("accepted");
    closePreferences();
  }, [closePreferences, gaMeasurementId]);

  const rejectNonEssential = useCallback(() => {
    setStoredConsent("rejected");
    if (gaMeasurementId) Object.assign(window, { [`ga-disable-${gaMeasurementId}`]: true });
    setConsent("rejected");
    closePreferences();
  }, [closePreferences, gaMeasurementId]);

  const openPreferences = useCallback(() => {
    preferenceButton.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setDrawerOpen(true);
  }, []);

  const showBanner = mounted && (consent === "unset" || drawerOpen);

  return (
    <ConsentContext.Provider
      value={{ consent, acceptAll, rejectNonEssential, openPreferences }}
    >
      {children}

      {/* Non-essential analytics only mount after explicit consent */}
      {analyticsEnabled && mounted && consent === "accepted" ? (
        <>
          <Analytics beforeSend={(event) => getStoredConsent() === "accepted" ? event : null} />
          <SpeedInsights beforeSend={(event) => getStoredConsent() === "accepted" ? event : null} />
          {gaMeasurementId ? <GoogleAnalytics gaId={gaMeasurementId} /> : null}
        </>
      ) : null}

      {showBanner ? (
        <aside
          aria-label="Cookie preferences"
          role="region"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#35483F] bg-[#172522] text-[#F5F4ED]"
        >
          <div className="crisp-container flex flex-col gap-2 py-3 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-sm font-semibold text-[#F5F4ED]">
                Cookie preferences
              </p>
              <p className="mt-1 text-xs leading-5 text-[#A8B9C4]">
                Allow optional analytics to help us understand how people use CRISP.{" "}
                <Link
                  href="/cookies"
                  className="text-[#D4F53C] underline underline-offset-2 hover:text-[#F5F4ED]"
                >
                  Cookies Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                ref={essentialButton}
                onClick={rejectNonEssential}
                className="min-h-10 rounded-[4px] border border-[#A8B9C4]/50 bg-transparent px-4 py-2 font-display text-xs font-semibold text-[#F5F4ED] transition-colors hover:border-[#F5F4ED] hover:bg-[#F5F4ED]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="min-h-10 rounded-[4px] border border-[#D4F53C] bg-[#D4F53C] px-4 py-2 font-display text-xs font-semibold text-[#172522] transition-colors hover:bg-[#c5e62f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
              >
                Accept analytics
              </button>
              {drawerOpen && consent !== "unset" ? (
                <button
                  type="button"
                  onClick={closePreferences}
                  aria-label="Close cookie preferences"
                  className="min-h-10 px-3 py-2 font-display text-xs font-semibold text-[#A8B9C4] hover:text-[#F5F4ED]"
                >
                  Close
                </button>
              ) : null}
            </div>
          </div>
        </aside>
      ) : null}
    </ConsentContext.Provider>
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
