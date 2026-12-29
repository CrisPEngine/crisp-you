"use client";

import { useEffect, useRef } from "react";

/** Lets the mountain and the lime field lean a few pixels towards the pointer. Mouse only, never with reduced motion. */
export function HeroDepth({ children, className }: { children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const art = ref.current, hero = art?.closest("section");
    if (!art || !hero || !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1100px) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const move = (event: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        art.style.setProperty("--lean-x", (event.clientX / window.innerWidth - .5).toFixed(3));
        art.style.setProperty("--lean-y", Math.min(1, event.clientY / window.innerHeight).toFixed(3));
      });
    };
    const rest = () => { art.style.removeProperty("--lean-x"); art.style.removeProperty("--lean-y"); };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", rest);
    return () => { cancelAnimationFrame(raf); hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", rest); };
  }, []);
  return <div ref={ref} className={className} aria-hidden="true">{children}</div>;
}
