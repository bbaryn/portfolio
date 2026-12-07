import { Providers } from "@/components/providers";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bartłomiej Baryń — Senior Software Engineer", // 43 chars, keep < 60
  description:
    "Senior Software Engineer from Gliwice, Poland. " +
    "I build web, mobile and desktop apps with React, React Native, Next.js, Node.js and AWS — end to end.",
  alternates: { canonical: "/" },
};

// Language before first paint, so the page never shows English and flips to Polish (the theme is handled by next-themes).
// Saved choice wins, otherwise the browser language. A non-English pick adds .lang-pending (see globals.css)
// until React renders that language; 3 s failsafe if JS fails.
const langScript = [
  "(function(){var d=document.documentElement,l;",
  'try{l=localStorage.getItem("lang")}catch(e){}',
  'if(l!=="pl"&&l!=="en")l=(navigator.language||"").indexOf("pl")===0?"pl":"en";',
  'd.lang=l;if(l!=="en"){d.classList.add("lang-pending");setTimeout(function(){d.classList.remove("lang-pending")},3000)}',
  "})()",
].join("");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline scripts (ours and next-themes') set lang and classes on <html> before React hydrates
    <html lang="en" className={`${montserrat.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: langScript,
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
