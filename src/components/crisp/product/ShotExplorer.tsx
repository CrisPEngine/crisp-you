"use client";

import { useId, useState } from "react";
import { shots, type ShotId } from "@/content/northline";
import { cn } from "@/lib/utils";
import styles from "./ProductShot.module.css";

/**
 * A product screen with the parts worth noticing. Choosing one enlarges it.
 * Choosing it again shows the whole screen.
 */
export function ShotExplorer({ id, children, className }: { id: ShotId; /** The ProductShot, rendered on the server. */ children: React.ReactNode; className?: string }) {
  const { parts, capture } = shots[id];
  const [focus, setFocus] = useState<string | null>(null);
  const base = useId();
  const region = focus && capture.regions?.[focus];
  const zoom = region ? Math.min(2.4, 1 / Math.max(region[2], region[3])) : 1;
  const clamp = (value: number) => Math.min(0, Math.max(1 - zoom, value));
  return (
    <div className={cn(styles.explorer, className)}>
      <div className={styles.view} data-focus={focus ?? undefined} style={region ? {
        "--zoom": zoom,
        "--pan-x": `${clamp(.5 - (region[0] + region[2] / 2) * zoom) * 100}%`,
        "--pan-y": `${clamp(.5 - (region[1] + region[3] / 2) * zoom) * 100}%`,
      } as React.CSSProperties : undefined}>
        {children}
      </div>
      <ul className={styles.parts} aria-label="What to look for">
        {parts.map((item) => {
          const on = focus === item.id;
          return (
            <li key={item.id} data-on={on || undefined}>
              <button type="button" aria-pressed={on} aria-describedby={`${base}-${item.id}`} onClick={() => setFocus(on ? null : item.id)}>{item.label}</button>
              <p id={`${base}-${item.id}`}>{item.note}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
