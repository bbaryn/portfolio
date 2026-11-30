import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { siteUrl } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bartłomiej Baryń — Senior Software Engineer", // 43 chars, keep < 60
  // 148 chars, keep ~140–160
  description:
    "Senior Software Engineer from Gliwice, Poland. " +
    "I build web, mobile and desktop apps with React, React Native, Next.js, Node.js and AWS — end to end.",
  alternates: { canonical: "/" },
};

// Runs inline in <head> before first paint, so neither the theme nor the language flips after the page shows.
// Theme and language: the saved choice wins, otherwise the OS / browser setting.
// A non-English pick adds .lang-pending (see globals.css) until React renders that language; 3 s failsafe if JS fails.
const bootScript = [
  "(function(){var d=document.documentElement,t,l;",
  'try{t=localStorage.getItem("theme");l=localStorage.getItem("lang")}catch(e){}',
  'if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))d.classList.add("dark");',
  'if(l!=="pl"&&l!=="en")l=(navigator.language||"").indexOf("pl")===0?"pl":"en";',
  'd.lang=l;if(l!=="en"){d.classList.add("lang-pending");setTimeout(function(){d.classList.remove("lang-pending")},3000)}',
  "})()",
].join("");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script sets lang and classes on <html> before React hydrates
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: bootScript,
          }}
        />
      </head>
      <body className="min-h-full overflow-x-clip">
        <div aria-hidden className="page-bg pointer-events-none fixed inset-0 -z-10" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
