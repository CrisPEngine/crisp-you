"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { currentAttribution, startAddress } from "@/lib/attribution";
import { isCurrent, isFresh, price, type Catalogue, type Offer, type Funding, type Interval } from "@/lib/catalogue";
import { site } from "@/config/site";
import { talkHref, talkLabel } from "@/config/commercial";
import { CrispButton } from "../Button";

const funded: Record<Funding, string> = {
  "external-assistant": "Your own assistant, connected through MCP and paid for on your plan with its provider",
  "crisp-managed": "AI managed by CRISP, up to the allowance shown",
  "own-key": "Your own AI provider key, billed to you by that provider",
};
const every = { month: "a month", year: "a year" } as const;
const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
const several = (count: number, one: string, many: string) => `${count.toLocaleString("en-GB")} ${count === 1 ? one : many}`;

/**
 * Shows the approved catalogue as it is. It never works out a price, a saving or a limit of its own.
 * A button leads to the application only after the browser has checked that the price is recent and the
 * offer hasn’t ended. Until then, and without JavaScript, it leads nowhere.
 */
export function PlanSelector({ catalogue, readAt }: { catalogue: Catalogue; readAt: number }) {
  const router = useRouter();
  const [now, setNow] = useState<number>();
  const intervals = (["month", "year"] as const).filter((interval) => catalogue.plans.some(({ offers }) => offers.some((offer) => offer.interval === interval)));
  const [interval, chooseInterval] = useState<Interval>(intervals[0]);
  const example = catalogue.status === "example";
  const stale = !example && now !== undefined && !isFresh(readAt, now);
  const open = catalogue.checkout === "open" && !stale;
  const ready = (offer: Offer, time: number | undefined) => time !== undefined && isFresh(readAt, time) && isCurrent(offer, time);

  useEffect(() => {
    const check = () => setNow(Date.now());
    const first = window.setTimeout(check);
    const timer = window.setInterval(check, 30_000);
    document.addEventListener("visibilitychange", check);
    return () => { window.clearTimeout(first); window.clearInterval(timer); document.removeEventListener("visibilitychange", check); };
  }, []);
  // Ask once for a newer page. If that one is stale too, the plans stay hidden.
  useEffect(() => { if (stale) router.refresh(); }, [stale, router]);

  if (stale) return (
    <div role="status" className="crisp-choose-closed">
      <p>These plans need refreshing, so we’re not showing prices that might have changed. Reload the page, or talk to us.</p>
      <div className="mt-5 flex flex-wrap gap-3"><CrispButton href={talkHref}>{talkLabel}</CrispButton><CrispButton href={site.signInHref} external={false} variant="secondary">Sign in</CrispButton></div>
    </div>
  );

  return (
    <div className="crisp-choose">
      {intervals.length > 1 && (
        <fieldset>
          <legend>Pay</legend>
          {intervals.map((value) => (
            <label key={value}><input type="radio" name="plan-interval" value={value} checked={interval === value} onChange={() => chooseInterval(value)} /><span>{value === "month" ? "Monthly" : "Yearly"}</span></label>
          ))}
        </fieldset>
      )}
      <ul className="crisp-choose-plans" data-count={catalogue.plans.length}>
        {catalogue.plans.map((plan) => {
          const offer = plan.offers.find((item) => item.interval === interval && (example || now === undefined || isCurrent(item, now)));
          const label = `Choose ${plan.name}`;
          return (
            <li key={plan.id} data-recommended={plan.recommended || undefined}>
              <div>
                <h3>{plan.name}</h3>
                {plan.recommended && <p className="crisp-choose-note">Recommended</p>}
                <p>{plan.summary}</p>
              </div>
              {offer ? (
                <div aria-live="polite">
                  <p key={offer.interval} className="crisp-choose-price"><strong>{price(offer)}</strong> {every[offer.interval]}</p>
                  <p>{offer.tax === "included" ? "Tax included" : "Plus any tax, shown before you pay"}</p>
                  {offer.special && <p className="crisp-choose-note">{offer.special.name}.{offer.special.priceHeld ? " You keep this price while your subscription stays active." : ""}{offer.special.endsAt ? ` Open to new customers until ${day(offer.special.endsAt)}.` : ""}</p>}
                </div>
              ) : <p>Not on sale {interval === "month" ? "monthly" : "yearly"}.</p>}
              {offer && (example ? <CrispButton disabled>{label}</CrispButton> : open ? (
                <a href={ready(offer, now) ? startAddress(offer.offerId, catalogue.version) : undefined} data-variant="primary" className="crisp-choose-button"
                  onClick={(event) => {
                    const clicked = Date.now();
                    if (!ready(offer, clicked)) { event.preventDefault(); setNow(clicked); return; }
                    trackEvent("plan_selected", { page: "/pricing", plan: plan.id, offer: offer.offerId, catalogue: catalogue.version });
                    // Read at the moment of the click, so withdrawing consent takes effect at once.
                    event.currentTarget.href = startAddress(offer.offerId, catalogue.version, currentAttribution());
                  }}>{label}</a>
              ) : <CrispButton href={talkHref}>{talkLabel}</CrispButton>)}
              <dl>
                <div><dt>Covers</dt><dd>{several(plan.workspaces, "workspace", "workspaces")}, {several(plan.people, "person", "people")}</dd></div>
                {plan.allowances.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.included.toLocaleString("en-GB")} {every[item.per]}<span>{item.atLimit === "stops" ? "Stops at the limit" : "Asks you before going further"}</span></dd></div>)}
                <div><dt>AI</dt><dd>{plan.funding.map((item) => <span key={item}>{funded[item]}</span>)}</dd></div>
              </dl>
            </li>
          );
        })}
      </ul>
      {open && !example && <noscript><p className="crisp-choose-closed">Choosing a plan needs JavaScript. You can also <a href={talkHref} className="underline underline-offset-4">talk to us</a>.</p></noscript>}
      {!open && <p role="status" className="crisp-choose-closed">We’ve paused new online sign-ups. Talk to us and we’ll help you start.</p>}
    </div>
  );
}
