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

// saved choice wins, otherwise the OS setting; runs inline in <head> before first paint
const themeScript = [
  '(function(){try{var t=localStorage.getItem("theme");',
  'if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))',
  'document.documentElement.classList.add("dark")}catch(e){}})()',
].join("");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script adds .dark before React hydrates
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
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
