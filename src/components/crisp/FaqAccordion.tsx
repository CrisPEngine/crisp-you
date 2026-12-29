import { cn } from "@/lib/utils";

export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({
  items,
  className,
}: {
  items: readonly FaqItem[];
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]", className)}>
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-start py-3 justify-between gap-4 font-display text-lg font-semibold leading-snug text-[#172522] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172522]">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="mt-1 shrink-0 font-display text-xl leading-none text-[#52655C] transition-transform duration-[var(--motion-fast)] group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mb-4 max-w-[68ch] text-base leading-7 text-[#52655C]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
