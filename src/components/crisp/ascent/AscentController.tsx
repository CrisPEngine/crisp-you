"use client";

import { useEffect, useRef } from "react";
import { STEPS, clamp, frameAt, linePath, waypointAt, widestPose } from "./timeline";
import { WAYPOINT_SAMPLES } from "./route";
import { trackEvent } from "@/lib/analytics";

/** Must match the media query in Ascent.module.css. CSS alone decides the layout. */
// Below these heights the product view would cover the summit or the stage links. Matches Ascent.module.css.
const PINNED = "(prefers-reduced-motion: no-preference) and (min-height: 660px) and (min-width: 360px), (prefers-reduced-motion: no-preference) and (min-height: 640px) and (min-width: 600px)";

export function AscentController({ children, className }: { children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const one = <T extends Element>(name: string) => track.querySelector<T>(`[data-ascent="${name}"]`);
    const all = <T extends Element>(name: string) => [...track.querySelectorAll<T>(`[data-ascent="${name}"]`)];
    const stage = one<HTMLElement>("stage"), ridge = one<HTMLElement>("ridge"), range = one<HTMLElement>("range");
    const slate = one<HTMLElement>("slate"), plane = one<HTMLElement>("plane");
    const ink = all<SVGPathElement>("ink"), guide = one<SVGPathElement>("guide");
    const markers = all<HTMLElement>("marker"), captions = all<HTMLElement>("caption");
    const steps = all<HTMLElement>("step"), links = all<HTMLAnchorElement>("link");
    if (!stage || !ridge || !range || !slate || !plane || !guide) return;

    const media = window.matchMedia(PINNED);
    let raf = 0, settle = 0, primed = false, position = 0, geometry = "", active = -1, pinned = media.matches, furthest = 0;

    const measure = () => {
      const box = track.getBoundingClientRect();
      const pin = parseFloat(getComputedStyle(stage).top) || 0;
      return { box, pin, width: stage.clientWidth, height: stage.clientHeight };
    };
    const jump = (delta: number) => window.scrollBy({ top: delta, behavior: "instant" });

    const setActive = (next: number) => {
      if (next === active) return;
      active = next;
      links.forEach((link, i) => i === next ? link.setAttribute("aria-current", "step") : link.removeAttribute("aria-current"));
      captions.forEach((caption, i) => { caption.toggleAttribute("data-active", i === next); caption.dataset.side = i < next ? "before" : "after"; });
      markers.forEach((marker, i) => { marker.toggleAttribute("data-active", i === next); marker.toggleAttribute("data-passed", i < next); });
      track.toggleAttribute("data-summit", next === STEPS - 1);
      if (next > furthest) {
        furthest = next;
        trackEvent("capability_explored", { page: "/", location: `ascent_${links[next]?.dataset.step ?? next}` }, { onceKey: `ascent:${next}` });
      }
    };

    /** Without the pinned stage the steps are ordinary content; only the current link follows. */
    const readStatic = () => {
      const middle = window.innerHeight * .45;
      let current = 0;
      steps.forEach((step, i) => { if (step.getBoundingClientRect().top < middle) current = i; });
      setActive(current);
    };

    const draw = () => {
      raf = 0;
      if (!pinned) return readStatic();
      let { box, pin, width, height } = measure();
      const run = box.height - height;
      if (run <= 0 || !width) return;
      // A resize or rotation changes the length of the track. Hold the reader's place in it.
      const next = `${Math.round(box.height)}x${width}`;
      if (geometry && geometry !== next && position > 0 && position < STEPS) {
        geometry = next;
        jump(box.top - pin + position / STEPS * run);
        ({ box, pin, width, height } = measure());
      }
      geometry = next;
      position = clamp((pin - box.top) / run) * STEPS;

      // Once the climb begins, have every screen ready, so none of them arrives blank.
      if (position > 0 && !primed) {
        primed = true;
        track.querySelectorAll<HTMLImageElement>('[data-ascent="caption"] img').forEach((image) => { image.loading = "eager"; image.decode().catch(() => {}); });
      }

      const frame = frameAt(position, width, height), { camera, origin } = frame;
      const widest = widestPose(width, height);
      ridge.style.width = `${widest}px`;
      ridge.style.transform = `translate3d(${camera.x}px,${camera.y}px,0) scale(${camera.width / widest})`;
      range.style.transform = `translate3d(${(camera.x - origin.x) * .1}px,${(camera.y - origin.y) * .1}px,0)`;
      slate.style.transform = `translate3d(${(camera.x - origin.x) * .5}px,${Math.max(0, (camera.y - origin.y) * 1.25)}px,0)`;
      plane.style.transform = `translate3d(0,${(1 - frame.summit) * 101}%,0)`;
      guide.setAttribute("d", linePath(camera));
      const done = linePath(camera, frame.reached);
      ink.forEach((path) => path.setAttribute("d", done));
      markers.forEach((marker, i) => {
        const at = waypointAt(i, camera);
        marker.style.transform = `translate3d(${at.x}px,${at.y}px,0)`;
        marker.toggleAttribute("data-reached", frame.reached >= WAYPOINT_SAMPLES[i] - .5);
      });
      setActive(frame.active);
      if (track.dataset.ready) return;
      track.dataset.ready = "true";
      // Scrolling moves the mountain. The words and the screen change in their own time, so stopping
      // anywhere always leaves a finished card. The first one is simply there.
      captions.forEach((caption) => { caption.dataset.swap = "still"; });
      settle = requestAnimationFrame(() => { settle = requestAnimationFrame(() => captions.forEach((caption) => { if (caption.dataset.swap) caption.dataset.swap = ""; })); });
    };
    const request = () => { raf ||= requestAnimationFrame(draw); };

    /** Reduced motion switched on or off mid-story: same step, same focus, no jump. */
    const onMode = () => {
      const box = track.getBoundingClientRect();
      const inside = box.top < window.innerHeight * .5 && box.bottom > window.innerHeight * .5;
      pinned = media.matches;
      geometry = "";
      if (!pinned) {
        delete track.dataset.ready;
        captions.forEach((caption) => { delete caption.dataset.swap; });
        [ridge, range, slate, plane, ...markers].forEach((element) => element.removeAttribute("style"));
      }
      if (inside && active >= 0) {
        if (pinned) {
          const { box: now, pin, height } = measure();
          jump(now.top - pin + (active + .5) / STEPS * (now.height - height));
        } else {
          jump(steps[active].getBoundingClientRect().top - window.innerHeight * .2);
        }
      }
      request();
    };

    /** Tabbing into a step that is not on screen brings the story to that step. */
    const onFocus = (event: FocusEvent) => {
      if (!pinned) return;
      const index = captions.findIndex((caption) => caption.contains(event.target as Node));
      if (index < 0 || index === active) return;
      const { box, pin, height } = measure();
      jump(box.top - pin + (index + .5) / STEPS * (box.height - height));
    };

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    media.addEventListener("change", onMode);
    track.addEventListener("focusin", onFocus);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(settle);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      media.removeEventListener("change", onMode);
      track.removeEventListener("focusin", onFocus);
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
