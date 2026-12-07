"use client";

import { useEffect, useRef } from "react";

/**
 * Custom violet cursor (dot + trailing ring) for mouse users.
 * It stays hidden on touch devices and until the pointer first moves, so it
 * never sits stranded in the top-left corner, and the ring stops trailing
 * when reduced motion is requested.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const show = (visible: boolean) => {
      const opacity = visible ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const moveCursor = (e: MouseEvent) => {
      const transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      dot.style.transform = transform;
      if (reduceMotion) {
        ring.style.transform = transform;
      } else {
        ring.animate([{ transform }], { duration: 500, fill: "forwards" });
      }
      show(true);
    };

    const hide = () => show(false);

    window.addEventListener("mousemove", moveCursor, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-purple-400 opacity-0 transition-opacity duration-300"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-10 w-10 rounded-full border border-purple-400 opacity-0 transition-opacity duration-300"
        style={{ boxShadow: "0 0 12px #A855F7, 0 0 25px #7B3FF2" }}
      />
    </>
  );
}
