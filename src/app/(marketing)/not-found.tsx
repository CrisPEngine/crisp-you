import Link from "next/link";
import { CrispButton } from "@/components/crisp/Button";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <>
      <section className="flex-1 bg-[#F5F4ED] py-20 text-[#172522] md:py-28">
        <div className="crisp-container">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#52655C]">
              404 / Page not found
            </p>
            <h1 className="crisp-h1 mt-3 text-[#172522]">
              We couldn’t find that page.
            </h1>
            <p className="crisp-body mt-5 text-[#52655C]">
              The page you requested may have moved or the URL may be mistyped.
              Explore the core CRISP platform pages below or return to the homepage.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CrispButton href="/" variant="primary" size="lg">
                Return home
              </CrispButton>
              <CrispButton href={site.requestAccessHref} variant="secondary" size="lg">
                Request access
              </CrispButton>
            </div>
            <div className="mt-12 grid gap-4 border-t border-[#D9DED5] pt-8 sm:grid-cols-3">
              <Link
                href="/product"
                className="border border-[#D9DED5] bg-[#FFFFFF] p-4 font-display text-sm font-semibold text-[#172522] hover:border-[#172522]"
              >
                Product overview &rarr;
              </Link>
              <Link
                href="/integrations"
                className="border border-[#D9DED5] bg-[#FFFFFF] p-4 font-display text-sm font-semibold text-[#172522] hover:border-[#172522]"
              >
                Integrations &rarr;
              </Link>
              <Link
                href="/blog"
                className="border border-[#D9DED5] bg-[#FFFFFF] p-4 font-display text-sm font-semibold text-[#172522] hover:border-[#172522]"
              >
                Insights &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
