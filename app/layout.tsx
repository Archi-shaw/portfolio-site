import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/app/component/motion/motion.css";
import Cursor from "@/app/component/Cursor";
import Footer from "@/app/component/Footer";
import { site } from "@/app/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const defaultTitle = `${site.name} | ${site.role}`;

/**
 * Absolute base for social preview URLs. Optional NEXT_PUBLIC_SITE_URL wins
 * (set it if you add a custom domain); otherwise Vercel's production domain,
 * which Vercel provides automatically; otherwise localhost for development.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.githubUrl }],
  creator: site.name,
  keywords: [
    "Archi Shaw",
    "portfolio",
    "full-stack developer",
    "software engineer",
    "Next.js",
    "Django",
    "FastAPI",
    "GenAI",
    "NLP",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${site.name} Portfolio`,
    title: defaultTitle,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    creator: site.twitterHandle,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0618",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#0B0618] antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-violet-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Cursor />
        {children}
        <Footer />
      </body>
    </html>
  );
}
