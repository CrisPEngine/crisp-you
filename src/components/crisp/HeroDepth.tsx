"use client";

import { useEffect, useRef } from "react";

const FOLLOWS = "(hover: hover) and (pointer: fine) and (min-width: 1100px) and (prefers-reduced-motion: no-preference)";
/** How quickly the scene catches up, in milliseconds. It is settled about a quarter of a second after the pointer stops. */
const CATCH_UP = 80;

/**
 * The mountain and the lime field lean a few pixels, by different amounts, which gives the scene depth.
 * Scenery only: no words, buttons or product screens move. Mouse only, never with reduced motion.
 */
export function HeroDepth({ children, className }: { children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const art = ref.current, hero = art?.closest("section");
    const rock = art?.querySelector<HTMLElement>("img"), field = art?.firstElementChild as HTMLElement | null;
    if (!art || !hero || !rock || !field) return;
    const media = window.matchMedia(FOLLOWS);
    let raf = 0, last = 0, x = 0, y = 0, toX = 0, toY = 0;

    const frame = (now: number) => {
      // Always from where the scene is now, so a change of direction never restarts or jumps.
      const step = 1 - Math.exp(-Math.min(now - last, 50) / CATCH_UP);
      last = now;
      x += (toX - x) * step;
      y += (toY - y) * step;
      const settled = Math.abs(toX - x) + Math.abs(toY - y) < .004;
      if (settled) { x = toX; y = toY; }
      rock.style.translate = `${(x * -12).toFixed(2)}px ${(y * 5).toFixed(2)}px`;
      field.style.translate = `${(x * 8).toFixed(2)}px 0`;
      raf = settled ? 0 : requestAnimationFrame(frame);
    };
    const aim = (nextX: number, nextY: number) => {
      toX = nextX; toY = nextY;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && media.matches) aim(event.clientX / window.innerWidth - .5, Math.min(1, event.clientY / window.innerHeight));
    };
    const rest = () => { if (x || y || toX || toY) aim(0, 0); };
    const mode = () => {
      if (media.matches) return;
      cancelAnimationFrame(raf);
      raf = x = y = toX = toY = 0;
      rock.style.translate = field.style.translate = "";
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", rest);
    media.addEventListener("change", mode);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", rest);
      media.removeEventListener("change", mode);
    };
  }, []);
  return <div ref={ref} className={className} aria-hidden="true">{children}</div>;
}
