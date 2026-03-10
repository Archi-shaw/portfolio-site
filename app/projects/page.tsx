"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/app/lib/project";

const page = () => {
      const [active, setActive] = useState(0);

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0618] text-white">
        <nav className="fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 flex items-center justify-center rounded-lg 
                         bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500
                        text-black font-bold
                        shadow-[0_0_12px_#A855F7]
                        hover:scale-110 transition">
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
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20">
        <div className="sticky top-32 h-fit">
          <Link
            href={projects[active].link}
            target="_blank"
            className="block rounded-xl overflow-hidden border border-red-400 hover:scale-[1.02] transition"
          >
            <Image
              src={projects[active].image}
              alt={projects[active].title}
              width={900}
              height={600}
              className="w-full h-auto"
            />
          </Link>
        </div>
        <div className="space-y-40">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={project.link}
              target="_blank"
              className="block min-h-[300px] cursor-pointer"
              onMouseEnter={() => setActive(index)}
            >
              <h2 className="text-2xl font-semibold mb-4 hover:text-purple-400 transition">
                {project.title}
              </h2>

              <p className="text-gray-400 mb-6 max-w-md">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-sm bg-gray-800 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
   </section>
  )
}

export default page;
