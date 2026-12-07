"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0618]";

const Navbar = () => {
  const pathname = usePathname();
  // Transparent over the top of the page, solid once content scrolls under it.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Main"
      className={`fixed left-0 top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled ? "border-white/[0.06] bg-[#0B0618]/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">

        <Link
          href="/"
          aria-label="Archi Shaw, home"
          className={`flex items-center gap-2 group rounded-lg ${focusRing}`}
        >
          <div
            aria-hidden
            className="w-9 h-9 flex items-center justify-center rounded-lg
            bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500
            text-black font-bold
            shadow-[0_0_12px_#A855F7]
            hover:scale-110 transition"
          >
            AS
          </div>

          <span className="hidden sm:block text-white font-semibold tracking-wide group-hover:text-purple-300 transition">
            Archi Shaw
          </span>
        </Link>

        <ul className="flex items-center gap-6 sm:gap-8 text-gray-300 font-medium">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded transition hover:text-purple-400 ${focusRing} ${
                    active ? "text-white" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
