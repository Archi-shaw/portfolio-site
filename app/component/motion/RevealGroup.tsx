"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Gap between elements that enter the viewport together. */
const STAGGER_MS = 110;

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Reveals every `[data-reveal]` element inside it once, the first time it
 * scrolls into view. Elements that arrive together are staggered in reading
 * order (top to bottom, then left to right) through the `--reveal-delay`
 * custom property; the motion itself lives in CSS.
 *
 * The hidden starting state only applies when scripting is on and the user
 * has not asked for reduced motion, so content is never stuck invisible.
 */
export default function RevealGroup({ children, className }: RevealGroupProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));

    const reveal = (el: HTMLElement, delay: number) => {
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.dataset.revealed = "true";
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => reveal(el, 0));
      root.dataset.revealReady = "true";
      return;
    }

    // If the CSS fallback already showed an element (slow hydration), keep it
    // shown instead of hiding it again.
    const pending = targets.filter((el) => {
      const shownByFallback = el
        .getAnimations()
        .some(
          (a) =>
            (a as CSSAnimation).animationName === "reveal-fallback" && a.playState === "finished",
        );
      if (shownByFallback) reveal(el, 0);
      return !shownByFallback;
    });
    root.dataset.revealReady = "true";

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          )
          .forEach((entry, i) => {
            reveal(entry.target as HTMLElement, i * STAGGER_MS);
            // Play once: never replay when scrolling back and forth.
            observer.unobserve(entry.target);
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    pending.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
