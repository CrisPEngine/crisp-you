"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "./ImmersiveAscent.module.css";

// Camera position, scale and route endpoints at the start of each chapter.
const wide = [
  { x: 0, y: 0, scale: 1, ink: .105, wash: 0 },
  { x: -5, y: -4, scale: 1.14, ink: .28, wash: 0 },
  { x: -33, y: 0, scale: 1.31, ink: .55, wash: .88 },
  { x: -12, y: 11, scale: 1.38, ink: .82, wash: .1 },
  { x: -33, y: 16, scale: 1.17, ink: 1, wash: .88 },
];

const portrait = [
  { x: 0, y: 0, scale: 1, ink: .06, wash: 0 },
  { x: 2, y: -3, scale: 1.09, ink: .26, wash: 0 },
  { x: -8, y: 4, scale: 1.24, ink: .57, wash: 0 },
  { x: -3, y: 12, scale: 1.28, ink: .82, wash: 0 },
  { x: -8, y: 17, scale: 1.13, ink: 1, wash: 0 },
];

function blend(from: number, to: number, fraction: number) {
  return from + (to - from) * fraction;
}

export function AscentMotion({ landscape, children, className }: { landscape: ReactNode; children: ReactNode; className?: string }) {
  const story = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = story.current;
    if (!root || typeof ResizeObserver === "undefined") return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mobile = window.matchMedia("(max-width: 820px)");
    const enoughHeight = window.matchMedia("(min-height: 620px)");
    const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-ascent-chapter]"));
    const scene = root.querySelector<HTMLElement>("[data-ascent-landscape]");
    if (!scene || chapters.length !== wide.length) return;
    const perspectives = Array.from(scene.querySelectorAll<HTMLElement>("[data-ascent-perspective]"));
    const compact = scene.hasAttribute("data-compact-stage");
    const loaded = new Set<string>();
    const pending = new Set<string>();
    let alive = true;
    let lastVisible = -1;

    let frame = 0;
    let anchors: number[] = [];
    let enabled = false;
    let lastPosition = -1;

    const renderPerspectives = (index: number, next: number, progress: number) => {
      const select = (element: HTMLElement) => mobile.matches ? element.dataset.portrait! : element.dataset.wide!;
      for (const position of new Set([index, next])) {
        const source = select(perspectives[position]);
        if (loaded.has(source) || pending.has(source)) continue;
        pending.add(source);
        const image = new Image();
        image.src = source;
        void image.decode().then(() => {
          if (!alive) return;
          loaded.add(source);
          lastPosition = -1;
          schedule();
        }).catch(() => { /* Keep the static still or last available shot. */ });
      }
      if (loaded.has(select(perspectives[index]))) lastVisible = index;
      if (lastVisible < 0 && loaded.has(select(perspectives[next]))) lastVisible = next;
      if (lastVisible < 0) return;
      const transition = Math.min(1, Math.max(0, (progress - .77) / .23));
      const mix = transition * transition * (3 - 2 * transition);
      const nextReady = loaded.has(select(perspectives[next]));
      perspectives.forEach((element, position) => {
        const source = select(element);
        if (loaded.has(source)) element.style.setProperty("--shot", `url("${source}")`);
        const outgoing = index !== next && nextReady && lastVisible === index;
        const incoming = outgoing && position === next;
        const opacity = position === lastVisible ? 1 : (incoming ? mix : 0);
        element.style.setProperty("--opacity", opacity.toFixed(4));
        if (compact) {
          element.style.setProperty("--reveal", opacity.toFixed(4));
          element.style.setProperty("--route-opacity", (position === lastVisible ? 1 - mix : 0).toFixed(4));
        }
        element.style.setProperty("--segment", position === index ? (next === index ? 1 : .12 + .88 * progress).toFixed(4) : "0");
      });
      if (scene.dataset.activeScene !== String(lastVisible)) {
        scene.dataset.activeScene = String(lastVisible);
        chapters.forEach((chapter, position) => {
          chapter.toggleAttribute("data-ascent-current", position === lastVisible);
        });
      }
      scene.style.setProperty("--journey-depth", (progress * 2.8).toFixed(3));
      if (!root.dataset.sceneReady) {
        root.dataset.sceneReady = "true";
        measure();
      }
    };

    const render = () => {
      frame = 0;
      const position = window.scrollY;
      if (position === lastPosition || !anchors.length) return;
      lastPosition = position;
      const poses = mobile.matches ? portrait : wide;
      const nextIndex = anchors.findIndex((anchor) => position < anchor);
      const index = nextIndex === -1 ? poses.length - 1 : Math.max(0, nextIndex - 1);
      const next = Math.min(index + 1, poses.length - 1);
      const span = Math.max(1, anchors[next] - anchors[index]);
      const progress = Math.min(1, Math.max(0, (position - anchors[index]) / span));
      if (perspectives.length === chapters.length) {
        if (position + innerHeight + 320 >= anchors[0]) renderPerspectives(index, next, progress);
        return;
      }
      const eased = progress * progress * (3 - 2 * progress);
      const a = poses[index];
      const b = poses[next];
      const x = blend(a.x, b.x, eased);
      const y = blend(a.y, b.y, eased);
      const scale = blend(a.scale, b.scale, eased);
      const ink = blend(a.ink, b.ink, progress);

      scene.style.setProperty("--camera-x", `${x.toFixed(3)}%`);
      scene.style.setProperty("--camera-y", `${y.toFixed(3)}%`);
      scene.style.setProperty("--camera-scale", scale.toFixed(4));
      scene.style.setProperty("--distance-x", `${(x * .38).toFixed(3)}%`);
      scene.style.setProperty("--distance-y", `${(y * .17).toFixed(3)}%`);
      scene.style.setProperty("--near-y", `${((ink - poses[0].ink) * 29 + y * .3).toFixed(3)}%`);
      scene.style.setProperty("--near-x", `${(x * 1.38).toFixed(3)}%`);
      scene.style.setProperty("--ink", ink.toFixed(4));
      scene.style.setProperty("--right-wash", mobile.matches ? "0" : blend(a.wash, b.wash, eased).toFixed(3));
      scene.style.setProperty("--left-wash", mobile.matches ? "1" : (1 - blend(a.wash, b.wash, eased) * .68).toFixed(3));
      scene.style.setProperty("--opening", Math.max(0, 1 - (ink - poses[0].ink) * 7).toFixed(3));
      scene.style.setProperty("--distance-alpha", Math.max(.24, 1 - (ink - .56) * 1.74).toFixed(3));
      scene.style.setProperty("--summit", Math.max(0, (ink - .91) / .09).toFixed(3));
    };

    const schedule = () => {
      if (enabled && !frame) frame = requestAnimationFrame(render);
    };

    const measure = () => {
      if (!enabled) return;
      const position = window.scrollY;
      const stickyTop = compact
        ? Number.parseFloat(getComputedStyle(chapters[0]).scrollMarginTop) || 0
        : Number.parseFloat(getComputedStyle(scene).top) || 0;
      anchors = chapters.map((chapter) => chapter.getBoundingClientRect().top + position - stickyTop);
      lastPosition = -1;
      schedule();
    };

    const resize = new ResizeObserver(measure);
    const update = () => {
      enabled = motion.matches && enoughHeight.matches;
      if (enabled) {
        root.dataset.motion = "on";
        measure();
      } else {
        delete root.dataset.motion;
        delete root.dataset.sceneReady;
        delete scene.dataset.activeScene;
        chapters.forEach((chapter) => chapter.removeAttribute("data-ascent-current"));
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    chapters.forEach((chapter) => resize.observe(chapter));
    resize.observe(scene);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    mobile.addEventListener("change", measure);
    motion.addEventListener("change", update);
    enoughHeight.addEventListener("change", update);
    update();

    return () => {
      alive = false;
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      mobile.removeEventListener("change", measure);
      motion.removeEventListener("change", update);
      enoughHeight.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={story} className={className ? `${styles.story} ${className}` : styles.story}>
      {landscape}
      <div className={styles.chapters}>{children}</div>
    </div>
  );
}
