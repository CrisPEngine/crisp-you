import type { ArticleBlock, ArticleSource } from "@/content/blog";
import { OlderAnchors } from "@/components/crisp/OlderAnchors";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";

/** `anchors` maps section links from the previous website to the headings that replaced them. */
export function ArticleContent({ blocks, anchors = {}, sources = [] }: { blocks: readonly ArticleBlock[]; anchors?: Record<string, string>; sources?: readonly ArticleSource[] }) {
  return (
    <div className="crisp-article">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph": return <p key={index}>{block.text}{block.cite && <> <a href={`#source-${block.cite}`} className="crisp-cite" aria-label={`Source: ${sources[block.cite - 1].publisher}`}>{block.cite}</a></>}</p>;
          case "heading": return <h2 key={index} id={block.id}><OlderAnchors ids={Object.keys(anchors).filter((old) => anchors[old] === block.id)} />{block.text}</h2>;
          case "try": return <aside key={index} className="crisp-try"><strong>Try this</strong><p>{block.text}</p></aside>;
          case "cards": return (
            <dl key={index} className="crisp-article-list">
              {block.items.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}
            </dl>
          );
          case "table": return (
            <div key={index} className="crisp-article-table" role="table" aria-label={block.headers.filter(Boolean).join(", ")} data-columns={block.headers.length}>
              <div role="row">{block.headers.map((header) => <span role="columnheader" key={header}>{header || <span className="sr-only">Topic</span>}</span>)}</div>
              {block.rows.map((row) => (
                <div role="row" key={row[0]}>{row.map((cell, i) => <span role={i === 0 ? "rowheader" : "cell"} key={i}>{i > 0 && <b aria-hidden="true">{block.headers[i]}</b>}{cell}</span>)}</div>
              ))}
            </div>
          );
          case "steps": return (
            <ol key={index} className="crisp-article-steps">
              {block.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}
            </ol>
          );
          case "ideaOutputs": return (
            <div key={index} className="crisp-article-idea">
              <p>{block.core}</p>
              <dl>{block.outputs.map((out) => <div key={out.channel}><dt>{out.channel}</dt><dd>{out.format}</dd></div>)}</dl>
            </div>
          );
          case "faq": return (
            <div key={index} className="pt-6"><h2 id="questions-answered">Questions people ask</h2><FaqAccordion items={block.items} className="mt-4" /></div>
          );
        }
      })}
      {sources.length > 0 && (
        <section aria-labelledby="sources">
          <h2 id="sources">Sources</h2>
          <ol className="crisp-sources">
            {sources.map(({ title, publisher, url, checked }, index) => (
              <li key={url} id={`source-${index + 1}`}><a href={url}>{title}</a><span>{publisher}. Checked {new Date(checked).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.</span></li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
