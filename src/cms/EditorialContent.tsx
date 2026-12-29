import Link from "next/link";
import type { ReactNode } from "react";
import { safeHttps } from "./content-api/markdown";
import type { EditorialDocument } from "./public-content";

type Node = { type: string; text?: string; format?: number; tag?: string; start?: number; fields?: { url?: string }; children?: Node[] };

function renderNode(node: Node, key: number): ReactNode {
  if (node.type === "text") {
    let result: ReactNode = node.text;
    const format = node.format ?? 0;
    if (format & 16) result = <code>{result}</code>;
    if (format & 8) result = <u>{result}</u>;
    if (format & 4) result = <s>{result}</s>;
    if (format & 2) result = <em>{result}</em>;
    if (format & 1) result = <strong>{result}</strong>;
    return <span key={key}>{result}</span>;
  }
  const children = node.children?.map(renderNode);
  switch (node.type) {
    case "paragraph": return <p key={key} dir="auto">{children}</p>;
    case "heading": return node.tag === "h3" ? <h3 key={key}>{children}</h3> : <h2 key={key}>{children}</h2>;
    case "quote": return <blockquote key={key}>{children}</blockquote>;
    case "list": return node.tag === "ol" ? <ol key={key} start={node.start}>{children}</ol> : <ul key={key}>{children}</ul>;
    case "listitem": return <li key={key}>{children}</li>;
    case "linebreak": return <br key={key} />;
    case "horizontalrule": return <hr key={key} />;
    case "code": return <pre key={key}><code>{children}</code></pre>;
    case "link": case "autolink": {
      const href = node.fields?.url;
      return href && safeHttps(href) ? <a key={key} href={href}>{children}</a> : <span key={key}>{children}</span>;
    }
    default: return <span key={key}>{children}</span>;
  }
}

export function EditorialContent({ document }: { document: EditorialDocument }) {
  return (
    <div className="crisp-editorial-content">
      {document.layout.map((block, index) => {
        if (block.blockType === "richText") return <div key={index}>{(block.content.root.children as Node[]).map(renderNode)}</div>;
        if (block.blockType === "callout") return <aside key={index}><h2>{block.heading}</h2><p>{block.text}</p></aside>;
        if (block.blockType === "cta" && /^\/(?!\/)[a-z0-9/#_-]*$/.test(block.href)) return <Link key={index} href={block.href} className="crisp-arrow-link">{block.label} ↗</Link>;
        return null;
      })}
      {document.sources?.length ? <section><h2>Sources</h2><ul>{document.sources.filter((source) => safeHttps(source.url)).map((source) => <li key={source.url}><a href={source.url}>{source.title}</a>{source.publisher && ` · ${source.publisher}`}</li>)}</ul></section> : null}
    </div>
  );
}
