import Link from "next/link";
import Navbar from "@/app/component/Navbar";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[80vh] flex-col items-center justify-center bg-[#0B0618] px-6 text-center text-white"
    >
      <Navbar />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-300/80">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-gray-400">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-10 items-center rounded-lg bg-violet-500 px-5 text-sm font-medium text-white transition-colors hover:bg-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0618]"
      >
        Back to home
      </Link>
    </main>
  );
}
