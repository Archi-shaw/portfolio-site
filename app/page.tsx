import Image from "next/image";
import { FaLinkedin, FaGithub, FaGlobe } from "react-icons/fa";
import Link from "next/link";
import { FaEnvelope } from "react-icons/fa";

export default function Hero() {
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

      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute right-[-120px] md:right-20 top-1/2 -translate-y-1/2
        w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] md:w-[600px] md:h-[600px]
        bg-purple-500/30 blur-[100px] md:blur-[160px] rounded-full">
      </div>
      <div className="relative z-10 max-w-7xl w-full px-6 md:px-10
        grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="text-center md:text-left">
          <p className="mt-18 sm:mt-14 text-gray-300 text-base max-w-xl mx-auto md:mx-0">
          Hi! I'm <span className="text-purple-400">Archi Shaw</span> , a passionate Tech Enthusiast, who enjoys exploring the intersection of software engineering and Artificial Intelligence. 🚀 I love experimenting with emerging technologies and building solutions that solve real-world problems.
          </p>
          <p className="mt-3 text-gray-300 text-base max-w-xl mx-auto md:mx-0">
          My journey in tech includes contributing to Kharagpur Winter of Code (KWoC), where I improved features and fixed issues across open-source projects, securing 3rd rank among 1400+ contributors. I also build AI-powered developer tools like QueryGPT, which converts natural language into GraphQL queries using LLM agents and RAG, enabling users to interact with APIs more intelligently. 🚀🤖
          </p>
          <p className="mt-3 text-gray-300 text-base max-w-xl mx-auto md:mx-0">
          Alongside development, I actively practice competitive programming, solving algorithmic problems on platforms like LeetCode, Codeforces, and CodeChef to strengthen my problem-solving and data structures skills. 📈
          </p>
          <p className="mt-3 text-gray-300 text-base max-w-xl mx-auto md:mx-0">
          I’m always excited to explore new technologies, collaborate with passionate builders, and work on projects that push the boundaries of innovation. Feel free to connect if you're interested in AI systems, developer tools, or impactful tech projects. 🤝✨
          </p>
          <div className="mt-0 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <div className="mt-6 flex gap-6 justify-center md:justify-start text-2xl">
  <a
    href="https://linkedin.com/in/yourprofile"
    target="_blank"
    className="text-gray-300 transition-all duration-300 
    hover:text-[#0A66C2] hover:scale-125
    hover:drop-shadow-[0_0_10px_#0A66C2]">
    <FaLinkedin />
  </a>

  <a
    href="https://github.com/yourusername"
    target="_blank"
    className="text-gray-300 transition-all duration-300 
    hover:text-white hover:scale-125
    hover:drop-shadow-[0_0_12px_white]">
    <FaGithub />
  </a>

  <a
    href="https://yourportfolio.com"
    target="_blank"
    className="text-gray-300 transition-all duration-300 
    hover:text-purple-400 hover:scale-125
    hover:rotate-6
    hover:drop-shadow-[0_0_12px_#A855F7]">
    <FaGlobe />
  </a>
  
   <Link
              href="/contact"
              className="text-gray-300 transition-all duration-300 
              hover:text-yellow-400 hover:scale-125
              hover:rotate-6
              hover:drop-shadow-[0_0_12px_#A855F7]"
            >
              <FaEnvelope />
            </Link>
</div>
          </div>
        </div>
       <div className="relative flex justify-center items-center mb-6 sm:mt-12 md:mt-0 group">

  <div className="absolute 
    w-[260px] h-[260px]
    sm:w-[320px] sm:h-[320px]
    md:w-[440px] md:h-[440px]
    rounded-full bg-purple-500/30 blur-3xl
    transition-all duration-500
    group-hover:blur-[120px] group-hover:bg-purple-400/40">
  </div>

  <div className="absolute 
    w-[240px] h-[240px]
    sm:w-[300px] sm:h-[300px]
    md:w-[420px] md:h-[420px]
    rounded-full border-[3px] border-purple-400
    shadow-[0_0_20px_#A855F7,0_0_60px_#7B3FF2,0_0_120px_#7B3FF2]
    transition-all duration-500
    group-hover:shadow-[0_0_40px_#C084FC,0_0_120px_#A855F7,0_0_200px_#7B3FF2]">
  </div>

  <div className="absolute 
    w-56 sm:w-64 md:w-96
    h-full rounded-full overflow-hidden">
    <div className="absolute top-0 left-[-75%] w-[50%] h-full
      bg-gradient-to-r from-transparent via-white/40 to-transparent
      skew-x-[-20deg]
      group-hover:left-[120%]
      transition-all duration-1000">
    </div>
  </div>

  <Image
    src="/pic.png"
    alt="Profile"
    width={400}
    height={400}
    priority
   className="relative z-10 
  w-56 sm:w-64 md:w-96
  h-auto object-cover rounded-full
  float"
  />

</div>
      </div>
    </section>
  );
}