"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { currentAttribution, startAddress } from "@/lib/attribution";
import { price, type Catalogue, type Funding, type Interval } from "@/lib/catalogue";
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

/** Shows the approved catalogue as it is. It never works out a price, a saving or a limit of its own. */
export function PlanSelector({ catalogue }: { catalogue: Catalogue }) {
  const intervals = (["month", "year"] as const).filter((interval) => catalogue.plans.some(({ offers }) => offers.some((offer) => offer.interval === interval)));
  const [interval, setInterval] = useState<Interval>(intervals[0]);
  const example = catalogue.status === "example";
  const open = catalogue.checkout === "open";

  return (
    <div className="crisp-choose">
      {intervals.length > 1 && (
        <fieldset>
          <legend>Pay</legend>
          {intervals.map((value) => (
            <label key={value}><input type="radio" name="plan-interval" value={value} checked={interval === value} onChange={() => setInterval(value)} /><span>{value === "month" ? "Monthly" : "Yearly"}</span></label>
          ))}
        </fieldset>
      )}
      <ul className="crisp-choose-plans" data-count={catalogue.plans.length}>
        {catalogue.plans.map((plan) => {
          const offer = plan.offers.find((item) => item.interval === interval);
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
                  <p className="crisp-choose-price"><strong>{price(offer)}</strong> {every[offer.interval]}</p>
                  <p>{offer.tax === "included" ? "Tax included" : "Plus any tax, shown before you pay"}</p>
                  {offer.special && <p className="crisp-choose-note">{offer.special.name}.{offer.special.priceHeld ? " You keep this price while your subscription stays active." : ""}{offer.special.endsAt ? ` Open to new customers until ${day(offer.special.endsAt)}.` : ""}</p>}
                </div>
              ) : <p>Not sold {interval === "month" ? "monthly" : "yearly"}.</p>}
              {offer && (example ? <CrispButton disabled>{label}</CrispButton> : open ? (
                <a href={startAddress(offer.offerId, catalogue.version)} data-variant="primary" className="crisp-choose-button"
                  onClick={(event) => {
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
      {!open && <p role="status" className="crisp-choose-closed">We’ve paused new online sign-ups. Talk to us and we’ll help you start.</p>}
    </div>
  );
}
