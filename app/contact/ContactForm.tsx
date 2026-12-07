"use client";

import React, { useRef, useState } from "react";
import { site } from "@/app/lib/site";

const inputClass =
  "peer w-full bg-transparent border-b border-gray-600 py-3 outline-none focus:border-purple-400 transition";
const labelClass =
  "pointer-events-none absolute left-0 top-3 text-gray-400 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-purple-400 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs";

/**
 * The site has no backend, so the form hands the message to the visitor's
 * email app with everything filled in (a mailto: link). Free and private:
 * no third-party form service sees the message.
 */
export default function ContactForm() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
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
      <form
        onSubmit={handleSubmit}
        className="relative space-y-8 p-6 sm:p-10 rounded-2xl bg-[#0B0618]"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-40"
          style={{
            background:
              "radial-gradient(500px circle at var(--x) var(--y), rgba(168,85,247,0.25), transparent 40%)",
          }}
        />
        <div className="relative">
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder=" "
            required
            className={inputClass}
          />
          <label htmlFor="contact-name" className={labelClass}>
            Your Name
          </label>
        </div>
        <div className="relative">
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder=" "
            required
            className={inputClass}
          />
          <label htmlFor="contact-email" className={labelClass}>
            Your Email
          </label>
        </div>
        <div className="relative">
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder=" "
            required
            className={`${inputClass} resize-y`}
          />
          <label htmlFor="contact-message" className={labelClass}>
            Your Message
          </label>
        </div>
        <button
          type="submit"
          className="relative w-full py-4 rounded-xl font-semibold overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0618]"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-70 group-hover:opacity-100 transition" />
          <span className="relative z-10 group-hover:tracking-widest transition">
            Send Message 🚀
          </span>
        </button>

        <p role="status" className="relative min-h-5 text-center text-sm text-gray-400">
          {opened ? "Your email app should open with the message ready to send." : ""}
        </p>
      </form>
    </div>
  );
}
