"use client";

import { useEffect } from "react";

/** What motion animates (components/home/parts.tsx). */
export const MOTION_TARGETS = "[data-reveal],[data-wipe],[data-draw]";

/** What startMotion needs from the browser, so that it can be tested without one. */
export type MotionEnv = {
  root: Pick<Element, "classList">;
  targets: () => Pick<Element, "classList">[];
  reducedMotion: Pick<MediaQueryList, "matches" | "addEventListener" | "removeEventListener">;
  Observer: typeof IntersectionObserver | undefined;
  on: (type: "beforeprint", fn: () => void) => void;
  off: (type: "beforeprint", fn: () => void) => void;
};

/**
 * Starts Home's motion and returns what stops it. "motion" goes on <html> only for a reader who has not asked for
 * reduced motion and whose browser can tell when something scrolls into view; each target then gets "in" as it enters
 * the window. Asking for reduced motion while the page is open, printing it, or leaving it settles everything at once.
 */
export function startMotion(env: MotionEnv): () => void {
  const { root, targets, reducedMotion, Observer } = env;
  if (!Observer) return () => {};
  const observer = new Observer(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        observer.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
  );
  const settle = () => {
    observer.disconnect();
    root.classList.remove("motion");
    for (const el of targets()) el.classList.add("in");
  };
  const onChange = () => {
    if (reducedMotion.matches) settle();
  };
  if (reducedMotion.matches) settle();
  else {
    root.classList.add("motion");
    for (const el of targets()) if (!el.classList.contains("in")) observer.observe(el as Element);
  }
  reducedMotion.addEventListener("change", onChange);
  env.on("beforeprint", settle);
  return () => {
    reducedMotion.removeEventListener("change", onChange);
    env.off("beforeprint", settle);
    settle();
  };
}

/**
 * Home's motion (DEC-400 part B, design e7): headings wipe in, cards rise in, the quotation's underline draws, each as it
 * scrolls into view. It is a class on <html>, "motion", added by this component once the page's script runs. Without it
 * (reduced motion, no JavaScript, before the script, or printing) the page is simply its settled state: nothing is
 * hidden. The header's compact state (html.scrolled) and its reading line are the header's own (components/header.tsx).
 */
export function HomeMotion() {
  useEffect(
    () =>
      startMotion({
        root: document.documentElement,
        targets: () => Array.from(document.querySelectorAll(MOTION_TARGETS)),
        reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)"),
        Observer: typeof IntersectionObserver === "undefined" ? undefined : IntersectionObserver,
        on: (type, fn) => window.addEventListener(type, fn),
        off: (type, fn) => window.removeEventListener(type, fn),
      }),
    [],
  );
  return null;
}
