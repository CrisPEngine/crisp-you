"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Detail that waits behind a button on phones and is simply there on larger screens.
 * CSS does the hiding (.crisp-fold), so without scripting everything shows. A link to
 * something inside opens it.
 */
export function PhoneFold({ label, children, className, tone = "light" }: { label: string; children: React.ReactNode; className?: string; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reveal = () => {
      const target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (!target || !body.current?.contains(target)) return;
      setOpen(true);
      requestAnimationFrame(() => target.scrollIntoView());
    };
    const first = requestAnimationFrame(reveal);
    window.addEventListener("hashchange", reveal);
    return () => { cancelAnimationFrame(first); window.removeEventListener("hashchange", reveal); };
  }, []);
  return (
    <div className={cn("crisp-fold", className)} data-tone={tone} data-open={open || undefined}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{label}</button>
      <div id={id} ref={body}><div>{children}</div></div>
    </div>
  );
}
