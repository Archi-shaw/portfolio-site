"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      const { clientX, clientY } = e;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${clientX}px, ${clientY}px)`;
      }

      if (ringRef.current) {
        ringRef.current.animate(
          [
            { transform: `translate(${clientX}px, ${clientY}px)` }
          ],
          {
            duration: 500,
            fill: "forwards"
          }
        );
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-[9999] w-2 h-2 bg-purple-400 rounded-full"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed z-[9998] w-10 h-10 border border-purple-400 rounded-full"
        style={{
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 12px #A855F7, 0 0 25px #7B3FF2"
        }}
      />
    </>
  );
}