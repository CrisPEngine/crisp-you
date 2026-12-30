import { statusSentence } from "./roadmap";

/**
 * Kinds of business, each with what CRISP would start from, what it would suggest and a sample of the work.
 * All of them are made up. None is a customer, and nothing here describes a result.
 * The places are spread across our first markets on purpose. Keep them that way.
 */
export type Sector = {
  id: string; label: string; business: string;
  knows: string; suggests: string; why: string;
  /** What the sample is, and the words themselves. */
  piece: string; sample: string; also: string;
  limit: string;
};

export const sectors: readonly Sector[] = [
  {
    id: "home-services", label: "Home services", business: "A roofing company in Ohio",
    knows: "Homeowners call after a storm, and most of them ask the same thing: does it need a repair or a new roof?",
    suggests: "Help people tell a repair from a replacement", why: "It answers the first question of nearly every call, and leads to an inspection the company wants to book.",
    piece: "Service page", sample: "One damaged area doesn’t always mean a new roof. Before you decide, ask for photos of what the inspector found and a price for each option.",
    also: "A post to share before storm season",
    limit: "Your crew checks every technical point. CRISP doesn’t give estimates or insurance advice.",
  },
  {
    id: "property", label: "Property", business: "A lettings agency in Leeds",
    knows: "New tenants all ask about deposits, repairs and moving in. The answers are buried in email threads.",
    suggests: "A moving-in guide for one area", why: "It helps people who are close to choosing, in a place the agency wants to be known for.",
    piece: "Area guide", sample: "Before you move in, ask for three things in writing: what the deposit covers, who pays for which repairs and when you get the keys.",
    also: "Three posts drawn from the guide",
    limit: "Your team checks legal points, prices and availability before anyone approves the piece.",
  },
  {
    id: "clinics", label: "Clinics", business: "A physiotherapy clinic in Melbourne",
    knows: "Patients call to ask what a first appointment involves. The website lists treatments and stops there.",
    suggests: "Explain the first appointment", why: "It’s the question people ask before they book, and the clinic can answer it with facts.",
    piece: "Website answer", sample: "Your first appointment starts with questions about your symptoms and history. The physiotherapist then looks at how you move and talks you through the options.",
    also: "Two educational posts from the same facts",
    limit: "A clinician reviews every word against the advertising rules that apply to the clinic. CRISP doesn’t give medical advice, doesn’t need patient data and shouldn’t be used to promise outcomes.",
  },
  {
    id: "hospitality", label: "Hospitality", business: "A small hotel in Abu Dhabi",
    knows: "Guests keep asking about breakfast before early day trips, and the busy season is a month away.",
    suggests: "Make early starts easy, and say so", why: "A small worry for guests, and something the hotel already does well.",
    piece: "Website section", sample: "Leaving before sunrise? Tell reception by 8 pm and we’ll have a packed breakfast and coffee waiting at the door.",
    also: "A seasonal offer and a post to go with it",
    limit: `CRISP works from what your team tells it, not from your review sites. ${statusSentence("reviews")}`,
  },
  {
    id: "professional", label: "Professional services", business: "An accountancy firm",
    knows: "Partners explain the same thing in most first meetings: what a buyer looks for in a business.",
    suggests: "Answer it in public, once", why: "It reaches owners early, and it leads to advice the firm wants to sell.",
    piece: "Article", sample: "Buyers ask about the accounts first. The question that catches owners out comes next: how would the business run without you?",
    also: "A LinkedIn draft that makes one point from the article",
    limit: `A named partner approves the exact version. ${statusSentence("linkedin")} Until that’s done, you post the draft yourself.`,
  },
  {
    id: "agencies", label: "Agencies", business: "An agency writing for a garden designer",
    knows: "The client never publishes plant prices and can’t stand the word “stunning”.",
    suggests: "Show how a small garden is planned", why: "Prospects ask about it first, and the client’s site shows only finished work.",
    piece: "Article for the client", sample: "We start with where the sun falls in the evening, because that’s where you’ll want to sit. The planting comes later.",
    also: "One numbered version for the client’s approver",
    limit: "Start with one client. Agency plans, extra seats and client logins aren’t on offer yet.",
  },
];

export const sectorNote = "These are examples. The businesses are made up, and none is a customer.";
