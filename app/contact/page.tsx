import type { Metadata } from "next";
import Navbar from "../component/Navbar";
import { site } from "../lib/site";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about internships, SDE roles or collaborations.`,
};

const Page = () => {
  return (
    <main
      id="main-content"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0618] text-white"
    >
      <Navbar />
      <div className="absolute w-[700px] h-[700px] bg-purple-600/30 blur-[200px] top-[-200px] left-[-200px]" />
      <div className="absolute w-[700px] h-[700px] bg-blue-600/30 blur-[200px] bottom-[-200px] right-[-200px]" />
      <div className="relative w-full max-w-xl px-6 pb-16 pt-28">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
          Let&apos;s Build Something
        </h1>
        <p className="mb-10 text-center text-gray-400">
          Open to internships, SDE roles and interesting collaborations.
        </p>
        <ContactForm />
        <p className="mt-8 text-center text-sm text-gray-400">
          Prefer email? Write to{" "}
          <a
            href={`mailto:${site.email}`}
            className="rounded text-gray-200 underline decoration-violet-400/40 underline-offset-4 transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
          >
            {site.email}
          </a>{" "}
          or connect on{" "}
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded text-gray-200 underline decoration-violet-400/40 underline-offset-4 transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
          >
            LinkedIn
          </a>
          .
        </p>
      </div>
    </main>
  );
};

export default Page;
