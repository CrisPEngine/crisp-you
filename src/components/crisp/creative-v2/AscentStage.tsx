"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Ascent.module.css";

export function AscentStage({ scenes, children }: { scenes: ReactNode[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const chapters = root.current?.querySelectorAll<HTMLElement>("[data-ascent-chapter]");
    if (!chapters?.length || typeof IntersectionObserver === "undefined") return;

    let observer: IntersectionObserver;
    const observeChapters = () => {
      observer?.disconnect();
      const activationLine = Math.round(window.innerHeight * .4);
      const bottomMargin = window.innerHeight - activationLine - 1;
      observer = new IntersectionObserver((entries) => {
        const active = entries.find((entry) => entry.isIntersecting);
        if (active) setCurrent(Number((active.target as HTMLElement).dataset.ascentChapter));
      }, { rootMargin: `-${activationLine}px 0px -${bottomMargin}px 0px` });
      chapters.forEach((chapter) => observer.observe(chapter));
    };

    observeChapters();
    window.addEventListener("resize", observeChapters);
    setEnhanced(true);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeChapters);
    };
  }, []);

  return (
    <div ref={root} className={styles.sequence} data-enhanced={enhanced || undefined}>
      <div className={styles.sticky} aria-hidden="true">
        {scenes.map((scene, index) => (
          <div key={index} className={styles.scene} data-current={index === current || undefined}>
            {scene}
          </div>
        ))}
      </div>
      <div className={styles.chapters}>{children}</div>
    </div>
  );
}
