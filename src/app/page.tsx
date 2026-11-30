import { BackToTop } from "@/components/back-to-top";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Overview } from "@/components/overview";
import { Work } from "@/components/work";
import { coreStack, profile, ui } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// Schema.org structured data: tells Google this is a person's profile page.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: ui.hero.role,
    url: siteUrl,
    sameAs: [profile.linkedin, profile.github],
    address: { "@type": "PostalAddress", addressLocality: "Gliwice", addressCountry: "PL" },
    knowsLanguage: ["pl", "en"],
    knowsAbout: coreStack,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // escape "<" so the JSON can never close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main>
        <Hero />
        <Overview />
        <Work />
        <Experience />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}
