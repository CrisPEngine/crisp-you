import MarketingLayout from "./(marketing)/layout";
import NotFound from "./(marketing)/not-found";

export const metadata = { title: "Page not found | CRISP", robots: { index: false, follow: false } };

export default async function GlobalNotFound() {
  return <MarketingLayout><NotFound /></MarketingLayout>;
}
