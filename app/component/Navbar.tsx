"use client";

import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">

        <Link href="/" className="flex items-center gap-2 group">
          <div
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

        <div className="flex items-center gap-8 text-gray-300 font-medium">
          <Link href="/projects" className="hover:text-purple-400 transition">
            Projects
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;