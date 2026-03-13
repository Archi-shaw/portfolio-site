"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/app/lib/project";
import Navbar from "@/app/component/Navbar";

const Page = () => {
  const [active, setActive] = useState(0);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActive(index);
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0.1,
      }
    );

    projectRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex justify-center bg-[#0B0618] text-white">
     <Navbar />
      <div className="max-w-7xl mx-auto px-6 pt-32 grid md:grid-cols-2 gap-32">
        <div className="sticky top-32 h-fit">
          <Link
            href={projects[active].link}
            target="_blank"
            className="block rounded-xl overflow-hidden border border-violet-400 hover:scale-[1.02] transition"
          >
            <Image
              src={projects[active].image}
              alt={projects[active].title}
              width={900}
              height={600}
              className="w-full h-auto transition-all duration-500"
            />
          </Link>
        </div>
        <div className="space-y-40">

          {projects.map((project, index) => (
            <div
            key={project.id}
            ref={(el) => (projectRefs.current[index] = el)}
            data-index={index}
           className={`min-h-[300px] transition-all duration-500 ${
        active === index ? "opacity-100" : "opacity-0"
        }`}
         >
              {/* <Link
                href={project.link}
                target="_blank"
                className="block cursor-pointer"
              >
                <h2 className="text-2xl font-semibold mb-4 hover:text-purple-400 transition">
                  {project.title}
                </h2>

               <p className="text-gray-400 mb-6 max-w-lg whitespace-pre-line">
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
              </Link> */}
              <Link
  href={project.link}
  target="_blank"
  className="block cursor-pointer group"
>
  {/* Project Title */}
  <h2 className="text-2xl font-semibold mb-4 transition-all duration-300 
  group-hover:text-purple-400 group-hover:translate-x-1">
    {project.title}
  </h2>

  {/* Description */}
  <p className="text-gray-400 mb-6 max-w-lg whitespace-pre-line leading-relaxed">
    {project.description}
  </p>

  {/* Tech Stack */}
  <div className="flex flex-wrap gap-3">
    {project.tech.map((t, i) => (
      <span
        key={t}
        style={{ transitionDelay: `${i * 40}ms` }}
        className="px-3 py-1 text-sm rounded-full bg-gray-800 border border-gray-700
        transition-all duration-300
        group-hover:-translate-y-1
        group-hover:scale-105
        hover:bg-purple-500/20
        hover:border-purple-400
        hover:text-purple-300"
      >
        {t}
      </span>
    ))}
  </div>
</Link>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Page;