"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** In-page contents that follow the reader. Plain links without scripting. */
export function Rail({ items, label, className, onSelect }: { items: readonly { id: string; label: string }[]; label: string; className?: string; onSelect?: (id: string) => void }) {
  const [current, setCurrent] = useState(items[0]?.id);
  const list = useRef<HTMLOListElement>(null);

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

  // On phones the rail scrolls sideways. Keep the current item in view without moving the page.
  useEffect(() => {
    const row = list.current, link = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !link || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: link.offsetLeft - row.clientWidth / 2 + link.offsetWidth / 2, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [current]);

  return (
    <nav aria-label={label} className={cn("crisp-rail", className)}>
      <ol ref={list}>{items.map((item) => <li key={item.id}><a href={`#${item.id}`} aria-current={item.id === current ? "location" : undefined} onClick={() => onSelect?.(item.id)}>{item.label}</a></li>)}</ol>
    </nav>
  );
}
