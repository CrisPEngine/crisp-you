import Link from "next/link";
import type { LegalPageContent, LegalSection } from "@/content/legal-pages";
import { cn } from "@/lib/utils";

type LegalPageRendererProps = {
  page: LegalPageContent;
  className?: string;
};

function LegalCards({
  items,
}: {
  items: readonly { title: string; body: string }[];
}) {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-[2px] border border-[#D9DED5] bg-[#FFFFFF] p-4"
        >
          <h3 className="font-display text-sm font-semibold text-[#172522]">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#52655C]">{item.body}</p>
        </article>
      ))}
    </div>
  );
}

function LegalSectionBlock({ section }: { section: LegalSection }) {
  return (
    <section className="border-t border-[#D9DED5] pt-8">
      <h2 className="crisp-h3 text-[#172522]">{section.heading}</h2>

      {section.paragraphs?.map((paragraph, index) => (
        <p
          key={`${section.heading}-${index}`}
          className="mt-3 text-base leading-7 text-[#172522]/85"
        >
          {paragraph}
        </p>
      ))}

      {section.inlineLink ? (
        <p className="mt-3 text-base leading-7 text-[#172522]/85">
          {section.inlineLink.before}
          <Link
            href={section.inlineLink.href}
            className="font-bold text-[#172522] underline underline-offset-4 hover:text-[#52655C]"
          >
            {section.inlineLink.label}
          </Link>
          {section.inlineLink.after}
        </p>
      ) : null}

      {section.table ? (
        <div role="region" aria-label={`${section.heading} table`} tabIndex={0} className="mt-5 overflow-x-auto border border-[#D9DED5]">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D9DED5] bg-[#172522] text-[#F5F4ED]">
                {section.table.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.08em]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DED5] bg-[#FFFFFF]">
              {section.table.rows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={
                        cellIdx === 0
                          ? "px-4 py-3.5 align-top font-display font-semibold text-[#172522]"
                          : "px-4 py-3.5 align-top text-[#52655C]"
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {section.cards ? <LegalCards items={section.cards} /> : null}

      {section.browserLinks ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {section.browserLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-[4px] border border-[#D9DED5] bg-[#FFFFFF] px-4 font-display text-sm font-semibold text-[#172522] transition-colors hover:border-[#172522]"
            >
              {link.label} &rarr;
            </a>
          ))}
        </div>
      ) : null}

      {section.contactLines ? (
        <div className="mt-4 rounded-[2px] border border-[#D9DED5] bg-[#FFFFFF] p-5">
          {section.contactLines.map((line) => (
            <p key={line} className="text-sm leading-6 text-[#172522]">
              {line.startsWith("Email:") ? (
                <>
                  Email:{" "}
                  <a
                    href={`mailto:${line.replace("Email:", "").trim()}`}
                    className="font-bold underline underline-offset-2"
                  >
                    {line.replace("Email:", "").trim()}
                  </a>
                </>
              ) : (
                line
              )}
            </p>
          ))}
          {section.productEnquiry ? (
            <p className="mt-3 text-sm leading-6 text-[#52655C]">
              Product enquiries:{" "}
              <a
                href={`mailto:${section.productEnquiry}`}
                className="font-bold text-[#172522] underline underline-offset-2"
              >
                {section.productEnquiry}
              </a>
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export function LegalPageRenderer({ page, className }: LegalPageRendererProps) {
  return (
    <div className={cn("max-w-3xl space-y-10", className)}>
      <div className="space-y-4">
        {page.intro.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="text-base leading-7 text-[#172522]/90"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {page.sections.map((section) => (
        <LegalSectionBlock key={section.heading} section={section} />
      ))}
    </div>
  );
}
