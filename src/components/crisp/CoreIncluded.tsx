import Link from "next/link";
import { PhoneFold } from "./PhoneFold";
import { metaScope, statusSentence } from "@/content/roadmap";

/** The short version of what CRISP Core delivers, for use beside the price. The full list is on Pricing. */
const delivers = [
  "Brand Brain, the business knowledge and preferences CRISP remembers",
  "Recommended opportunities, with the reasons for each",
  "Research, campaign plans and drafts for your website and social channels",
  "Checks and approval of an exact version",
  "Publishing approved posts to connected Meta accounts",
  "An Inbox that answers questions about work in progress",
  "A connection for your own AI assistant, if you use one",
] as const;

export function CoreIncluded({ full = "/pricing#included" }: { full?: string }) {
  return (
    <>
      <h3>What’s in CRISP Core today</h3>
      <PhoneFold label="See all seven parts" tone="dark" className="mt-3"><ul>{delivers.map((item) => <li key={item}>{item}</li>)}</ul></PhoneFold>
      <p>{metaScope}</p>
      <p>{statusSentence("linkedin", "payload")} {statusSentence("reviews", "growth")} <Link href={full}>See everything included</Link></p>
    </>
  );
}
