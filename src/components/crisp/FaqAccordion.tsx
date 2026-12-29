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
    <div className={cn("divide-y divide-[#D9DED5] border-y border-[#D9DED5]", className)}>
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-semibold leading-snug text-[#172522] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172522]">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="mt-1 shrink-0 font-display text-xl leading-none text-[#52655C] transition-transform duration-150 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-[68ch] text-base leading-7 text-[#52655C]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
