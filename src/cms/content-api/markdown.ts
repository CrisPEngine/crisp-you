import { fromMarkdown } from "mdast-util-from-markdown";
import { gfmFromMarkdown } from "mdast-util-gfm";
import { gfm } from "micromark-extension-gfm";
import type { RootContent, PhrasingContent, List, Paragraph } from "mdast";

type LexicalNode = { type: string; version: number; [field: string]: unknown };
export type LexicalDocument = { root: LexicalNode & { direction: "ltr"; format: ""; indent: number; children: LexicalNode[] } };
const lexicalTypes = new Set(["root", "paragraph", "heading", "text", "link", "quote", "code", "horizontalrule", "list", "listitem"]);

function unsupported(): never {
  throw new Error("Unsupported Markdown or Lexical semantics");
}

export function safeHttps(value: string): boolean {
  if (!value || value.length > 2048 || value.trim() !== value || /[\x00-\x1f\x7f]/u.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function element(type: string, children: LexicalNode[], fields: Record<string, unknown> = {}) {
  return { type, version: 1, direction: "ltr" as const, format: "" as const, indent: 0, textFormat: 0, textStyle: "", children, ...fields };
}

function text(value: string, format: number) {
  return { type: "text", version: 1, text: value, detail: 0, format, mode: "normal", style: "" };
}

function inline(part: PhrasingContent, format = 0): LexicalNode[] {
  switch (part.type) {
    case "text": return [text(part.value, format)];
    case "inlineCode": return [text(part.value, format | 16)];
    case "emphasis": return phrasing(part.children, format | 2);
    case "strong": return phrasing(part.children, format | 1);
    case "delete": return phrasing(part.children, format | 4);
    case "break": return [text("\n", format)];
    case "link":
      if (part.title != null || !safeHttps(part.url)) return unsupported();
      return [{ type: "link", version: 3, fields: { linkType: "custom", url: part.url, newTab: false }, direction: "ltr", format: "", indent: 0, children: phrasing(part.children, format) }];
    default: return unsupported();
  }
}

function phrasing(children: PhrasingContent[], format = 0) {
  const nodes = children.flatMap((child) => inline(child, format));
  return nodes.length ? nodes : [text("", 0)];
}

function list(part: List): LexicalNode {
  const items = part.children.map((item, index) => {
    const [paragraph, ...nested] = item.children;
    if (item.checked != null || paragraph?.type !== "paragraph" || nested.some((child) => child.type !== "list")) return unsupported();
    return element("listitem", [...phrasing(paragraph.children), ...nested.map((child) => list(child as List))], { value: index + 1 });
  });
  return element("list", items, { listType: part.ordered ? "number" : "bullet", start: part.start ?? 1, tag: part.ordered ? "ol" : "ul" });
}

function paragraphChildren(part: Paragraph) {
  return phrasing(part.children);
}

function block(part: RootContent): LexicalNode {
  switch (part.type) {
    case "paragraph": return element("paragraph", paragraphChildren(part));
    case "heading":
      if (part.depth !== 2 && part.depth !== 3) return unsupported();
      return element("heading", phrasing(part.children), { tag: `h${part.depth}` });
    case "blockquote": {
      const [paragraph] = part.children;
      if (part.children.length !== 1 || paragraph.type !== "paragraph") return unsupported();
      return element("quote", paragraphChildren(paragraph));
    }
    case "list": return list(part);
    case "thematicBreak": return { type: "horizontalrule", version: 1 };
    case "code":
      if (part.meta != null) return unsupported();
      return element("code", [text(part.value, 0)], part.lang == null ? {} : { language: part.lang });
    default: return unsupported();
  }
}

function boundTree(root: { children?: unknown[] }) {
  const pending = [{ value: root, depth: 0 }];
  let count = 0;
  while (pending.length) {
    const { value, depth } = pending.pop()!;
    if (++count > 12_000 || depth > 32) return unsupported();
    for (const child of value.children ?? []) pending.push({ value: child as typeof root, depth: depth + 1 });
  }
}

export function markdownToLexical(markdown: string): LexicalDocument {
  if (/<script|javascript:|onerror=|<iframe/i.test(markdown)) return unsupported();
  const source = markdown.replace(/\r\n/g, "\n");
  // Recognise the legacy single-line table representation before checking supported nodes.
  const repaired = source.split("\n").map((line) => line.split("|").length >= 6 && /-{3,}/.test(line) ? line.replace(/ \| \| /g, " |\n| ") : line).join("\n");
  const parse = (input: string) => fromMarkdown(input, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });
  const ast = parse(repaired);
  boundTree(ast);
  if (!ast.children.length) return unsupported();
  const originalChildren = ast.children.map(block);
  const separated = ast.children.map((part) => repaired.slice(part.position?.start.offset, part.position?.end.offset)).join("\n\n").trim();
  const mapped = parse(separated);
  boundTree(mapped);
  const children = mapped.children.map(block);
  if (JSON.stringify(children) !== JSON.stringify(originalChildren) || repaired !== source) return unsupported();
  return { root: { type: "root", version: 1, direction: "ltr", format: "", indent: 0, children } };
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return unsupported();
  return value as Record<string, unknown>;
}

export function canonicalLexical(value: unknown): LexicalDocument {
  const document = record(value);
  if (Object.keys(document).length !== 1 || record(document.root).type !== "root") return unsupported();
  let count = 0;
  function normalize(value: unknown, depth: number): Record<string, unknown> {
    const node = record(value);
    if (++count > 12_000 || depth > 32 || typeof node.type !== "string" || !lexicalTypes.has(node.type)) return unsupported();
    const projected = { ...node };
    if (node.type === "link") {
      delete projected.id;
      const fields = record(node.fields);
      if (typeof fields.url !== "string" || !safeHttps(fields.url) || fields.linkType !== "custom" || fields.newTab !== false) return unsupported();
    }
    if (node.type === "text" && typeof node.text !== "string") return unsupported();
    if (node.children !== undefined) {
      if (!Array.isArray(node.children)) return unsupported();
      projected.children = node.children.map((child) => normalize(child, depth + 1));
    }
    return projected;
  }
  const root = normalize(document.root, 0);
  if (!Array.isArray(root.children) || root.children.length === 0) return unsupported();
  return { root } as LexicalDocument;
}
