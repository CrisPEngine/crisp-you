import Link from "next/link";
import type { LegalPageContent, LegalSection } from "@/content/legal-pages";
import { Rail } from "@/components/crisp/Rail";

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function LegalSectionBlock({ section }: { section: LegalSection }) {
  return (
    <section className="crisp-legal-section">
      <h2 id={anchor(section.heading)}>{section.heading}</h2>
      {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      {section.inlineLink && <p>{section.inlineLink.before}<Link href={section.inlineLink.href}>{section.inlineLink.label}</Link>{section.inlineLink.after}</p>}
      {section.table && (
        <div role="region" aria-label={`${section.heading} table`} tabIndex={0} className="overflow-x-auto">
          <table>
            <thead><tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
            <tbody>{section.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {section.cards && <dl className="crisp-article-list">{section.cards.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>}
      {section.browserLinks && (
        <ul>{section.browserLinks.map((link) => <li key={link.label}><a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">{link.label}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
      )}
      {section.contactLines && (
        <address>
          {section.contactLines.map((line) => {
            const email = line.startsWith("Email:") ? line.replace("Email:", "").trim() : null;
            return <p key={line}>{email ? <>Email: <a href={`mailto:${email}`}>{email}</a></> : line}</p>;
          })}
          {section.productEnquiry && <p>Product enquiries: <a href={`mailto:${section.productEnquiry}`}>{section.productEnquiry}</a></p>}
        </address>
      )}
    </section>
  );
}

export function LegalPageRenderer({ page, context }: { page: LegalPageContent; context: string }) {
  return (
    <>
    <p role="note" className="mb-10 max-w-[78ch] border-l-4 border-[var(--color-summit)] bg-[var(--color-alpine)] p-5"><strong className="font-display">Before you read this.</strong> {context}</p>
    <div className="crisp-article-layout">
      <aside><Rail items={page.sections.map(({ heading }) => ({ id: anchor(heading), label: heading }))} label="On this page" /></aside>
      <div className="crisp-legal min-w-0">
        {page.intro.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
        {page.sections.map((section) => <LegalSectionBlock key={section.heading} section={section} />)}
      </div>
    </div>
    </>
  );
}
