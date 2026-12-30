export type ContentCard = {
  title: string;
  body: string;
};

export type ContentTable = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type ContentStep = {
  title: string;
  body: string;
};

export type LandingSection =
  | {
      type: "cards";
      heading: string;
      body?: string;
      cards: readonly ContentCard[];
    }
  | {
      type: "table";
      heading: string;
      body?: string;
      table: ContentTable;
    }
  | {
      type: "steps";
      heading: string;
      body?: string;
      steps: readonly ContentStep[];
    }
  | {
      /** One illustrative opportunity, worked through for this audience. */
      type: "example";
      heading: string;
      body?: string;
      business: string;
      idea: string;
      because: readonly string[];
      prepares: readonly string[];
      decision: string;
    };

export type LandingFaqItem = {
  question: string;
  answer: string;
};

export type LandingPageContent = {
  path: string;
  seoTitle: string;
  description: string;
  /** Where the page sits, shown as its parent in the breadcrumb. */
  parent: { label: string; href: string };
  crumb: string;
  headline: string;
  heroCopy: string;
  sections: readonly LandingSection[];
  faq?: readonly LandingFaqItem[];
  finalCtaHeading?: string;
  finalCtaCopy?: string;
  relatedLinks: readonly { label: string; href: string }[];
};
