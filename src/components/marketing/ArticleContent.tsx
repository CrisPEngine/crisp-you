import type { ArticleBlock } from "@/content/blog";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { PlatformText } from "./PlatformText";

export function ArticleContent({ blocks }: { blocks: readonly ArticleBlock[] }) {
  return (
    <div className="crisp-article">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph": return <p key={index}><PlatformText>{block.text}</PlatformText></p>;
          case "heading": return <h2 key={index} id={block.id}><PlatformText>{block.text}</PlatformText></h2>;
          case "try": return <aside key={index} className="crisp-try"><strong>Try this</strong><p>{block.text}</p></aside>;
          case "cards": return (
            <dl key={index} className="crisp-article-list">
              {block.items.map((item) => <div key={item.title}><dt>{item.title}</dt><dd><PlatformText>{item.body}</PlatformText></dd></div>)}
            </dl>
          );
          case "table": return (
            <div key={index} className="crisp-article-table" role="table" aria-label={block.headers.join(", ")} data-columns={block.headers.length}>
              <div role="row">{block.headers.map((header) => <span role="columnheader" key={header}>{header}</span>)}</div>
              {block.rows.map((row) => (
                <div role="row" key={row[0]}>{row.map((cell, i) => <span role={i === 0 ? "rowheader" : "cell"} key={i}>{i > 0 && <b aria-hidden="true">{block.headers[i]}</b>}<PlatformText>{cell}</PlatformText></span>)}</div>
              ))}
            </div>
          );
          case "steps": return (
            <ol key={index} className="crisp-article-steps">
              {block.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p><PlatformText>{item.body}</PlatformText></p></li>)}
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
    </div>
  );
}
