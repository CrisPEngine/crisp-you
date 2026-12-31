import Link from "next/link";
import { folian } from "@/content/folian";
import { Section } from "./Section";

/** CRISP used on our own product. The short version introduces it, and the Demo page tells the rest. */
export function FolianProof({ brief = false }: { brief?: boolean }) {
  const { article, checkedOn, limit, story, summary } = folian;
  const read = <a href={article.url} target="_blank" rel="noopener noreferrer" className="crisp-arrow-link">Read the article on folian.app</a>;
  return (
    <Section tone={brief ? "alpine" : "mineral"} id="folian" compact={brief} className="scroll-mt-16">
      <div className="crisp-split-head">
        <h2 className="crisp-h2">{brief ? "We use it on our own business." : "A real one: our own business."}</h2>
        <p className={`crisp-body ${brief ? "text-[var(--color-muted)]" : "text-[var(--color-glacier)]"}`}>{summary}</p>
      </div>
      {brief ? (
        <>
          <div className="mt-6 border-y border-[var(--color-mineral)]">
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="crisp-editorial-link">
              <span><strong>{article.title}</strong><span>Prepared in CRISP, approved by a person and live on folian.app. Read the article.</span></span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="mt-2"><Link href="/demo#folian" className="crisp-arrow-link">See how it was made</Link></p>
        </>
      ) : (
        <>
          <dl className="crisp-facts mt-8">{story.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
          <p className="mt-6">{read}</p>
          <p className="mt-3 max-w-[70ch] text-[var(--color-glacier)]">{limit} Folian belongs to us, so this isn’t a customer’s recommendation. Checked on {checkedOn}.</p>
        </>
      )}
    </Section>
  );
}
