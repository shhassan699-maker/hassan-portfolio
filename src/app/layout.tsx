import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionMotion from "@/components/SectionMotion";
import PointerEffects from "@/components/PointerEffects";
import Intro from "@/components/Intro";
import "./globals.css";
import "./motion.css";
import "./cinematic.css";
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const title = "Muhammad Hassan Sheikh — SQA Engineer";
// Opening sequence control. Repeat visit in this session: "skip" (no sequence,
// hero animates at once). Any input during the sequence: "cut" (the overlay
// disappears, but the hero keeps its timing so nothing under the pointer
// moves mid-click).
const introScript = `try{var r=document.documentElement,s=sessionStorage;if(s.getItem("hs-intro"))r.dataset.intro="skip";else{s.setItem("hs-intro","1");var e=["pointerdown","keydown","wheel","touchstart"],c=function(){r.dataset.intro||(r.dataset.intro="cut");o()},o=function(){e.forEach(function(n){removeEventListener(n,c,true)})};e.forEach(function(n){addEventListener(n,c,{capture:true,passive:true})});setTimeout(o,2000)}}catch(x){}`;
const description =
  "SQA Engineer in Islamabad, Pakistan with 2+ years of experience and 50+ web, Android, and iOS apps tested and shipped. Catching bugs before your users do.";
// Set the actual deployment origin when deploying; never assume a public domain.
const siteOrigin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : {}),
  title: { default: title, template: "%s — Hassan Sheikh" },
  description,
  authors: [{ name: "Muhammad Hassan Sheikh" }],
  keywords: [
    "SQA Engineer",
    "Software Quality Assurance",
    "Manual Testing",
    "API Testing",
    "Playwright",
    "Mobile QA",
    "Islamabad",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Hassan Sheikh · SQA Engineer",
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Extensions may add attributes to html before hydration. Suppression is
    // limited to this element; mismatches in portfolio content still warn.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before first paint, independent of hydration. */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className={`${sans.variable} ${mono.variable}`}>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer />
        <Intro />
        <SectionMotion />
        <PointerEffects />
      </body>
    </html>
  );
}
