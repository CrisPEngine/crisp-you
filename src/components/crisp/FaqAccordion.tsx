import { cn } from "@/lib/utils";
import { Disclosure } from "./Disclosure";

export type FaqItem = { question: string; answer: string };

export function FaqAccordion({ items, className }: { items: readonly FaqItem[]; className?: string }) {
  return (
    <div className={cn("crisp-faq", className)}>
      {items.map((item) => <Disclosure key={item.question} summary={item.question}><p>{item.answer}</p></Disclosure>)}
    </div>
  );
}
