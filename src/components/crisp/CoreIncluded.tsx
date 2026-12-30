import Link from "next/link";
import { PhoneFold } from "./PhoneFold";
import { core, metaScope, statusSentence } from "@/content/roadmap";

/** What’s in CRISP Core, from the capability registry, for use beside the price. Pricing explains each one. */
export function CoreIncluded({ full = "/pricing#included" }: { full?: string }) {
  return (
    <>
      <h3>What’s in CRISP Core today</h3>
      <PhoneFold label="See what’s included" tone="dark" className="mt-3"><ul>{core.map(({ id, name }) => <li key={id}>{name}</li>)}</ul></PhoneFold>
      <p>{metaScope}</p>
      <p>{statusSentence("linkedin", "payload")} {statusSentence("reviews", "growth")} <Link href={full}>See everything included</Link></p>
    </>
  );
}
