"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type TabItem = { id: string; label: string; content: React.ReactNode };

/**
 * Tabs whose panels share one grid cell, so the page never changes height when the choice
 * changes. The marker under the tabs travels to the new choice. Arrow keys, Home and End work.
 */
export function Tabs({ id, label, items, onSelect, className }: { id: string; label: string; items: readonly TabItem[]; onSelect?: (id: string) => void; className?: string }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useLayoutEffect(() => {
    const row = list.current;
    if (!row) return;
    const place = () => {
      const tab = tabs.current[active];
      if (!tab) return;
      row.style.setProperty("--tab-x", `${tab.offsetLeft}px`);
      row.style.setProperty("--tab-y", `${tab.offsetTop + tab.offsetHeight}px`);
      row.style.setProperty("--tab-w", `${tab.offsetWidth}`);
      // On phones the row scrolls sideways. Bring the choice into view without moving the page.
      if (row.scrollWidth > row.clientWidth) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(row);
    return () => observer.disconnect();
  }, [active]);

  const select = (index: number) => { setActive(index); onSelect?.(items[index].id); };
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const next = { ArrowRight: (index + 1) % items.length, ArrowLeft: (index - 1 + items.length) % items.length, Home: 0, End: items.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={cn("crisp-tabs", className)}>
      <div ref={list} role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button key={item.id} ref={(element) => { tabs.current[index] = element; }} type="button" role="tab" id={`${id}-tab-${item.id}`}
            aria-controls={`${id}-panel-${item.id}`} aria-selected={index === active} tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)} onKeyDown={(event) => onKeyDown(event, index)}>{item.label}</button>
        ))}
      </div>
      <div className="crisp-tab-panels">
        {items.map((item, index) => (
          <div key={item.id} role="tabpanel" id={`${id}-panel-${item.id}`} aria-labelledby={`${id}-tab-${item.id}`} tabIndex={index === active ? 0 : -1} data-active={index === active || undefined}>{item.content}</div>
        ))}
      </div>
    </div>
  );
}
