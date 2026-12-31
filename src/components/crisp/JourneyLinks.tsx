import { sales } from "@/config/commercial";
import { CrispButton } from "./Button";
import { Section } from "./Section";

const evaluationLinks = {
  demo: { href: "/demo", label: "See CRISP in action", event: "demo_engagement" },
  product: { href: "/product", label: "Explore the platform", event: "capability_explored" },
  pricing: { href: "/pricing", label: sales.pricingLink, event: "pricing_intent" },
  roadmap: { href: "/roadmap", label: "See the roadmap", event: "capability_explored" },
  integrations: { href: "/integrations", label: "Explore integrations", event: "integration_interest" },
  trust: { href: "/trust", label: "Review controls and governance", event: "capability_explored" },
} as const;

export function JourneyLinks({ page, routes }: { page: string; routes: readonly (keyof typeof evaluationLinks)[] }) {
  return (
    <Section tone="alpine" compact borderTop className="py-[var(--space-5)]">
      <nav aria-label="Explore CRISP">
        <ul className="flex flex-wrap gap-3">
          {routes.map((route) => {
            const { href, label, event } = evaluationLinks[route];
            return (
              <li key={route}>
                <CrispButton href={href} variant="ghost" className="-ml-2" event={event} eventProps={{ page, location: "evaluation_links" }}>
                  {label} <span aria-hidden="true">↗</span>
                </CrispButton>
              </li>
            );
          })}
        </ul>
      </nav>
    </Section>
  );
}
