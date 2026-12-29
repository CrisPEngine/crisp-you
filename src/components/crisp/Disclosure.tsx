"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A native <details> that opens and closes smoothly in every browser. Without scripting,
 * or with reduced motion, it is simply a <details>. Interrupting it mid-way reverses from
 * where it is, so quick repeated taps never jump.
 */
export function Disclosure({ summary, children, className, open }: { summary: React.ReactNode; children: React.ReactNode; className?: string; open?: boolean }) {
  const root = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const running = useRef<Animation>(null);

  function toggle(event: React.MouseEvent) {
    const details = root.current, panel = body.current;
    if (!details || !panel || !panel.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    const opening = !details.open || details.dataset.closing !== undefined;
    const from = details.open ? panel.getBoundingClientRect().height : 0;
    running.current?.cancel();
    details.open = true;
    details.toggleAttribute("data-closing", !opening);
    const to = opening ? panel.scrollHeight : 0;
    const animation = panel.animate(
      [{ height: `${from}px`, opacity: from ? 1 : 0 }, { height: `${to}px`, opacity: opening ? 1 : 0 }],
      { duration: Math.min(380, 220 + Math.abs(to - from) * .4), easing: "cubic-bezier(.22,.9,.24,1)" },
    );
    running.current = animation;
    animation.onfinish = () => {
      if (!opening) details.open = false;
      details.removeAttribute("data-closing");
    };
  }

  return (
    <details ref={root} open={open} className={cn("crisp-disclosure", className)}>
      <summary onClick={toggle}><span>{summary}</span><i aria-hidden="true" /></summary>
      <div ref={body} className="crisp-disclosure-body"><div>{children}</div></div>
    </details>
  );
}
