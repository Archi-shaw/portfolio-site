"use client";

import React, { useRef } from "react";
import Navbar from "../component/Navbar";

const Page = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0618] text-white">
      <Navbar />
      <div className="absolute w-[700px] h-[700px] bg-purple-600/30 blur-[200px] top-[-200px] left-[-200px]" />
      <div className="absolute w-[700px] h-[700px] bg-blue-600/30 blur-[200px] bottom-[-200px] right-[-200px]" />
      <div className="relative w-full max-w-xl px-6">
        <h1 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
           Let&apos;s Build Something
        </h1>
        <div
          ref={cardRef}
          onMouseMove={handleMove}
          style={
            {
              "--x": "50%",
              "--y": "50%",
            } as React.CSSProperties
          }
          className="relative p-[2px] rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"
        >
          <form className="relative space-y-8 p-10 rounded-2xl bg-[#0B0618]">
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-40"
              style={{
                background:
                  "radial-gradient(500px circle at var(--x) var(--y), rgba(168,85,247,0.25), transparent 40%)",
              }}
            />
            <div className="relative">
              <input
                placeholder=" "
                required
                className="peer w-full bg-transparent border-b border-gray-600 py-3 outline-none focus:border-purple-400 transition"
              />
              <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all 
              peer-focus:-top-4 peer-focus:text-xs peer-focus:text-purple-400 
              peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm">
                Your Name
              </label>
            </div>
            <div className="relative">
              <input
                type="email"
                placeholder=" "
                required
                className="peer w-full bg-transparent border-b border-gray-600 py-3 outline-none focus:border-purple-400 transition"
              />
              <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all 
              peer-focus:-top-4 peer-focus:text-xs peer-focus:text-purple-400 
              peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm">
                Your Email
              </label>
            </div>
            <div className="relative">
              <textarea
                rows={4}
                placeholder=" "
                required
                className="peer w-full bg-transparent border-b border-gray-600 py-3 outline-none focus:border-purple-400 transition"
              />
              <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all 
              peer-focus:-top-4 peer-focus:text-xs peer-focus:text-purple-400 
              peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm">
                Your Message
              </label>
            </div>
            <button
              type="submit"
              className="relative w-full py-4 rounded-xl font-semibold overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-70 group-hover:opacity-100 transition" />
              <span className="relative z-10 group-hover:tracking-widest transition">
                Send Message 🚀
              </span>
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default Page;