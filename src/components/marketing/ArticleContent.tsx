import type { ArticleBlock } from "@/content/blog";
import { site, cta } from "@/config/site";
import { CrispButton } from "@/components/crisp/Button";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { PlatformText } from "./PlatformText";

export function ArticleContent({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p
              key={index}
              className="text-base leading-8 text-[#172522]/90"
            >
              <PlatformText>{block.text}</PlatformText>
            </p>
          );
        }

        if (block.type === "heading") {
          return (
            <h2
              key={index}
              id={block.id}
              className="crisp-h3 pt-4 text-[#172522]"
            >
              <PlatformText>{block.text}</PlatformText>
            </h2>
          );
        }

        if (block.type === "cards") {
          return (
            <div key={index} className="grid gap-4 sm:grid-cols-2">
              {block.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[2px] border border-[#D9DED5] bg-[#FFFFFF] p-5"
                >
                  <h3 className="font-display text-base font-semibold text-[#172522]">
                    <PlatformText>{item.title}</PlatformText>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#52655C]">
                    <PlatformText>{item.body}</PlatformText>
                  </p>
                </article>
              ))}
            </div>
          );
        }

        if (block.type === "table") {
          return (
            <div
              key={index}
              className="overflow-x-auto border border-[#D9DED5]"
              role="region"
              aria-label={`Article table: ${block.headers.join(", ")}`}
              tabIndex={0}
            >
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D9DED5] bg-[#172522] text-[#F5F4ED]">
                    {block.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.08em]"
                      >
                        <PlatformText>{header}</PlatformText>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9DED5] bg-[#FFFFFF]">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={
                            cIdx === 0
                              ? "px-4 py-3.5 align-top font-display font-semibold text-[#172522]"
                              : "px-4 py-3.5 align-top text-[#52655C]"
                          }
                        >
                          <PlatformText>{cell}</PlatformText>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === "steps") {
          return (
            <ol key={index} className="space-y-3">
              {block.items.map((item, sIdx) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-[2px] border border-[#D9DED5] bg-[#FFFFFF] p-5"
                >
                  <span className="font-display text-sm font-bold tabular-nums text-[#52655C]">
                    {String(sIdx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#172522]">
                      <PlatformText>{item.title}</PlatformText>
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#52655C]">
                      <PlatformText>{item.body}</PlatformText>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "ideaOutputs") {
          return (
            <div
              key={index}
              className="rounded-[2px] border border-[#172522] bg-[#FFFFFF] p-6"
            >
              <p className="font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#52655C]">
                Core topic
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-[#172522]">
                <PlatformText>{block.core}</PlatformText>
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {block.outputs.map((out) => (
                  <div
                    key={`${out.channel}-${out.format}`}
                    className="border border-[#D9DED5] bg-[#F5F4ED] p-3.5"
                  >
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#172522]">
                      <PlatformText>{out.channel}</PlatformText>
                    </p>
                    <p className="mt-1 text-sm text-[#52655C]">
                      <PlatformText>{out.format}</PlatformText>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.type === "faq") {
          return <FaqAccordion key={index} items={block.items} />;
        }

        return null;
      })}
    </div>
  );
}

export function ArticleCta({
  label,
  href,
}: {
  label: string;
  href?: string;
}) {
  const safeHref =
    href && href.startsWith("/") ? href : site.requestAccessHref;
  return (
    <div
      data-crisp-theme="mineral"
      className="mt-10 rounded-[2px] border border-[#172522] bg-[#172522] p-6 text-[#F5F4ED] sm:p-8"
    >
      <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#D4F53C]">
        {site.tagline}
      </p>
      <p className="mt-2 font-display text-xl font-semibold text-[#F5F4ED]">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-[#A8B9C4]">
        Evaluate CRISP&apos;s pilot workflow for brand context, human review and
        draft-only CMS handoff.
      </p>
      <div className="mt-5">
        <CrispButton
          href={safeHref}
          variant="primary"
          event="cce_blog_cta_click"
        >
          {cta.primary}
        </CrispButton>
      </div>
    </div>
  );
}
