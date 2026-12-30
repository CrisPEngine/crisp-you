"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** In-page contents that follow the reader. Plain links without scripting. */
export function Rail({ items, label, className, onSelect }: { items: readonly { id: string; label: string }[]; label: string; className?: string; onSelect?: (id: string) => void }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * .38;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let next = items[0]?.id;
      for (const { id } of items) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) next = id;
      setCurrent(atEnd ? items[items.length - 1]?.id : next);
    };
    const request = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", request); window.removeEventListener("resize", request); };
  }, [items]);

  return (
    <nav aria-label={label} className={cn("crisp-rail", className)}>
      <ol>{items.map((item) => <li key={item.id}><a href={`#${item.id}`} aria-current={item.id === current ? "location" : undefined} onClick={() => onSelect?.(item.id)}>{item.label}</a></li>)}</ol>
    </nav>
  );
}
