// Interface copy, contact details and the tech stack.
import type { T } from "./types";

export const profile = {
  name: "Bartłomiej Baryń",
  email: "bartlomiej.baryn@gmail.com",
  linkedin: "https://www.linkedin.com/in/baryn-6337b7105",
};

export const ui = {
  nav: {
    stack: { en: "Overview", pl: "W skrócie" },
    work: { en: "Work", pl: "Projekty" },
    experience: { en: "Experience", pl: "Doświadczenie" },
    contact: { en: "Contact", pl: "Kontakt" },
  },
  menu: "Menu",
  darkMode: { en: "Dark mode", pl: "Tryb ciemny" },
  backToTop: { en: "Back to top", pl: "Wróć na górę" },
  newTab: { en: "(opens in a new tab)", pl: "(otwiera się w nowej karcie)" },
  hero: {
    badge: { en: "Based in Gliwice, Poland", pl: "Gliwice, Polska" },
    role: "Senior Software Engineer",
    focus: "Web, Mobile & Desktop (React, React Native, Node.js)",
    summary: {
      en:
        "I design, build and maintain web, mobile and desktop products — React and React Native on the front, Node.js and AWS on the back. " +
        "End-to-end features, direct client collaboration and software that holds up under real load.",
      pl:
        "Projektuję, buduję i utrzymuję produkty webowe, mobilne i desktopowe — React i React Native na froncie, Node.js i AWS na backendzie. " +
        "Funkcje end-to-end, bezpośrednia współpraca z klientem i oprogramowanie, które wytrzymuje realne obciążenie.",
    },
    ctaWork: { en: "View projects", pl: "Zobacz projekty" },
    ctaContact: { en: "Get in touch", pl: "Kontakt" },
  },
  bento: {
    eyebrow: { en: "Overview", pl: "W skrócie" },
    title: { en: "Web, mobile and the backend in between.", pl: "Web, mobile i backend pomiędzy." },
    webTitle: { en: "Web apps", pl: "Aplikacje webowe" },
    webText: {
      en: "Dashboards, SaaS and e-commerce in React & Next.js — fast, accessible and built for heavy data.",
      pl: "Dashboardy, SaaS i e-commerce w React i Next.js — szybkie, dostępne i gotowe na duże ilości danych.",
    },
    webNote: { en: "Concept preview · analytics dashboard", pl: "Podgląd poglądowy · dashboard analityczny" },
    mobileTitle: { en: "Mobile apps", pl: "Aplikacje mobilne" },
    mobileText: {
      en: "React Native, Tamagui & Ionic — one TypeScript codebase for iOS, Android and the web.",
      pl: "React Native, Tamagui i Ionic — jeden kod TypeScript dla iOS, Androida i weba.",
    },
    mobileNote: { en: "Concept preview · AI invoice app", pl: "Podgląd poglądowy · aplikacja do faktur z AI" },
    archTitle: { en: "End-to-end architecture", pl: "Architektura end-to-end" },
    archText: {
      en: "From the app in your pocket to the query plan in the database.",
      pl: "Od aplikacji w kieszeni po plan zapytania w bazie danych.",
    },
    stackTitle: { en: "Tech stack", pl: "Technologie" },
    all: { en: "All", pl: "Wszystko" },
    liveTitle: { en: "System status", pl: "Status systemu" },
    demo: { en: "demo data", pl: "dane demo" },
    operational: { en: "All systems operational", pl: "Wszystkie systemy działają" },
    latency: { en: "API latency", pl: "Opóźnienie API" },
    uptime: { en: "Uptime · 30 days", pl: "Dostępność · 30 dni" },
    localTime: { en: "Local time · Gliwice", pl: "Czas lokalny · Gliwice" },
  },
  work: {
    eyebrow: "Case studies",
    title: { en: "Selected work, measured in results.", pl: "Wybrane projekty i ich wyniki." },
    note: {
      en: "Results are team outcomes I contributed to.",
      pl: "Wyniki to efekty pracy zespołów, w których działałem.",
    },
    problem: "Problem",
    solution: { en: "Solution", pl: "Rozwiązanie" },
    responsibilities: { en: "Responsibilities", pl: "Zakres odpowiedzialności" },
  },
  experience: {
    eyebrow: { en: "Experience", pl: "Doświadczenie" },
    title: { en: "Teams and products I work with.", pl: "Zespoły i produkty, które współtworzę." },
    note: {
      en: "A selection of the projects I'm proudest of, not the full list.",
      pl: "Wybrane projekty, z których jestem najbardziej dumny. To nie jest pełna lista.",
    },
    languages: { en: "Languages", pl: "Języki" },
    beyond: { en: "Beyond code", pl: "Poza kodem" },
  },
  contact: {
    title: { en: "Let's build something reliable.", pl: "Zbudujmy coś niezawodnego." },
    text: {
      en: "Have a web, mobile or backend project in mind? Get in touch.",
      pl: "Masz w planach projekt webowy, mobilny lub backendowy? Napisz do mnie.",
    },
  },
};

export const stack: { id: string; label: T; items: string[] }[] = [
  { id: "frontend", label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "HTML5", "CSS3"] },
  { id: "mobile", label: "Mobile", items: ["React Native", "Tamagui", "Ionic"] },
  { id: "backend", label: "Backend", items: ["Node.js", "NestJS", "Express.js", "Python", "FastAPI", "Django", "Temporal", "REST APIs"] },
  {
    id: "data",
    label: { en: "Databases", pl: "Bazy danych" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "InfluxDB", "Redis", "Drizzle ORM"],
  },
  { id: "devops", label: { en: "Cloud & DevOps", pl: "Chmura i DevOps" }, items: ["AWS", "AWS Lambda", "Docker", "CI/CD", "Vercel"] },
  {
    id: "tools",
    label: { en: "Desktop & tools", pl: "Desktop i narzędzia" },
    items: ["Electron", "Git", "Jest", "Claude Code", "Cursor AI", "GitHub Copilot"],
  },
];
