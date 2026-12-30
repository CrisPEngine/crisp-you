import Link from "next/link";
import { selling, talkHref } from "@/config/commercial";
import { capacityView, launchOffer, offerWords, type LaunchOffer as Offer } from "@/config/offer";
import { cta } from "@/config/site";
import { CrispButton } from "./Button";
import styles from "./LaunchOffer.module.css";

const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
const places = (count: number) => `${count} ${count === 1 ? "place" : "places"}`;

/** The price in one line, for the top of a page. Shows nothing once the application’s catalogue has taken over. */
export function OfferLine({ className }: { className?: string }) {
  if (selling) return null;
  const { state, launch, standard, short } = offerWords();
  return (
    <p className={`${styles.line} ${className ?? ""}`}>
      {state === "available" ? <><strong>{launch} a month</strong> <span>for the first {launchOffer.firstPayingCustomers} paying customers. Standard price {standard}.</span></> : <strong>{short}</strong>}{" "}
      <Link href="/pricing">See pricing</Link>
    </p>
  );
}

/** How the launch places are shared out. Drawn only from approved counts that add up. */
function Capacity({ offer }: { offer: Offer }) {
  const view = capacityView(offer);
  if (!view) return null;
  const { total, reserved, allocated, left, reservedPart, allocatedPart, countedOn } = view;
  return (
    <div className={styles.capacity}>
      <p><strong>{left} of {places(total)} open</strong></p>
      <div className={styles.bar} role="img" aria-label={`${places(total)} in the launch offer. ${reserved} reserved for prospective launch customers, ${allocated} confirmed for new customers and ${left} open.`}>
        <i data-reserved="" style={{ width: `${reservedPart}%` }} /><i data-allocated="" style={{ width: `${allocatedPart}%` }} />
      </div>
      <ul>
        <li data-reserved="">{reserved} reserved for prospective launch customers. They haven’t necessarily bought.</li>
        <li data-allocated="">{allocated} confirmed for new customers</li>
      </ul>
      <p className={styles.counted}>Counted on {day(countedOn)}.</p>
    </div>
  );
}

/** The offer itself: what it costs, what the condition is and what to do next. */
export function LaunchOffer({ offer = launchOffer, location, children }: { offer?: Offer; location: string; /** What’s included. */ children: React.ReactNode }) {
  if (selling && offer === launchOffer) return null;
  const { state, launch, standard, saving, percent, price, sentence, limit, requests } = offerWords(offer);
  const window = state === "available" ? offer.window : null;
  return (
    <div className={styles.offer} data-crisp-theme="mineral" data-offer={offer.version} data-offer-state={state}>
      <div className={styles.price}>
        <h3>{offer.product}{state === "available" && <span>Launch offer</span>}</h3>
        {price ? <p className={styles.amount}><strong>{price}</strong> a month</p> : <p className={styles.sentence}>{sentence}</p>}
        {state === "available" && (
          <>
            <p className={styles.standard}>The standard price will be <strong>{standard} a month</strong> once the offer closes. At launch you pay <strong>{saving} less</strong>, about {percent}%.</p>
            <p className={styles.limit}>{limit}{window && ` Open until ${day(window.endsAt)}.`}</p>
            <Capacity offer={offer} />
          </>
        )}
        {state === "ended" && <p className={styles.limit}>{limit}</p>}
        <div className={styles.actions}>
          <CrispButton href={talkHref} size="lg" event="hero_cta_click" eventProps={{ location }}>{cta.primary}</CrispButton>
        </div>
        <p className={styles.small}>{requests} We confirm the price, usage, any tax and terms in writing before you choose. Online checkout isn’t open yet.</p>
      </div>
      <div className={styles.included}>{children}</div>
    </div>
  );
}
