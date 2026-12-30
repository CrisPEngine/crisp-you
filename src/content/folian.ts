/**
 * Our own proof story. Folian is another product from the people who make CRISP, so it’s never called a
 * customer and nobody is quoted.
 *
 * Every statement here can be checked in public on folian.app, or was read from CRISP’s own records and
 * release notes. Traffic, sales and time saved are left out because no measurement connects them to CRISP.
 * Before adding a figure, record its period, its source and exactly what it shows.
 */
export const folian = {
  url: "https://folian.app",
  article: { title: "How to Organize Timelines in Fiction", url: "https://folian.app/articles/how-to-organize-timelines-in-fiction" },
  checkedOn: "30 December 2026",
  summary: "Folian is writing software for authors. We make it too, so it’s where CRISP gets used on real marketing first.",
  story: [
    ["What Folian sells", "A place to write a long book and keep its characters, dates and facts consistent."],
    ["The opportunity", "Writers lose track of when things happen in a story. It’s a problem Folian is built to help with, so an article about it reaches the right people."],
    ["What was prepared in CRISP", "A practical guide with a worked calendar. It names the outside sources it uses, and says which examples are invented."],
    ["Who decided", "People did. CRISP kept the approval, the draft sent to the website and the published page as separate records."],
    ["What came out", "The guide is live on Folian’s website, and you can read it."],
  ],
  limit: "We haven’t published traffic or sales figures for it. We’d need to show what we measured, when, and that CRISP made the difference.",
} as const;
