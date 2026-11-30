// Case studies shown in the Work section.
import type { T } from "./types";

export const caseStudies: {
  title: string;
  client: T;
  period: T;
  problem: T;
  solution: T;
  url?: string;
  metrics: { value: string; label: T }[];
  responsibilities: T[];
  tech: string[];
}[] = [
  {
    title: "Anti-Fraud · Tech-Travel Platform",
    client: { en: "Future Processing · global UK-based company", pl: "Future Processing · globalna firma z UK" },
    period: { en: "Dec 2025 – present", pl: "gru 2025 – obecnie" },
    problem: {
      en: "A large-scale travel, loyalty and insurance platform processing millions of transactions needed stronger protection against fraud.",
      pl: "Platforma travel, loyalty i ubezpieczeń przetwarzająca miliony transakcji potrzebowała skuteczniejszej ochrony przed nadużyciami.",
    },
    solution: {
      en: "Catch suspicious transactions in real time instead of after the fact.",
      pl: "Wyłapywanie podejrzanych transakcji w czasie rzeczywistym, a nie po fakcie.",
    },
    metrics: [{ value: "−25%", label: { en: "fraudulent transactions", pl: "oszukańczych transakcji" } }],
    responsibilities: [
      {
        en: "Real-time data-validation workflows on AWS Lambda and Node.js",
        pl: "Walidacja danych w czasie rzeczywistym na AWS Lambda i Node.js",
      },
      {
        en: "Low-latency, fault-tolerant processing on a high-load platform",
        pl: "Niskie opóźnienia i odporność na awarie na platformie o dużym obciążeniu",
      },
      { en: "Integration standards aligned across 3+ development teams", pl: "Wspólne standardy integracji z 3+ zespołami deweloperskimi" },
      { en: "Integration work with SnapLogic and .NET services", pl: "Integracje z SnapLogic i usługami .NET" },
    ],
    tech: ["Node.js", "AWS Lambda", "TypeScript", "React", "SnapLogic", ".NET"],
  },
  {
    title: "AI-Powered Accounting Platform",
    client: { en: "Swedish fintech company", pl: "Szwedzki fintech" },
    period: { en: "Apr 2026 – Oct 2026", pl: "kwi 2026 – paź 2026" },
    problem: {
      en: "Invoice processing was slow and manual, and the product had to work equally well on web and mobile.",
      pl: "Obsługa faktur była powolna i ręczna, a produkt musiał działać równie dobrze na webie i na mobile.",
    },
    solution: {
      en: "Let AI read the invoices, and share one TypeScript codebase across web and mobile.",
      pl: "Faktury odczytuje AI, a web i mobile dzielą jeden kod TypeScript.",
    },
    metrics: [
      { value: "−60%", label: { en: "manual invoice-processing time", pl: "czasu ręcznej obsługi faktur" } },
      { value: "75%+", label: { en: "code shared web ↔ mobile", pl: "kodu wspólnego web ↔ mobile" } },
    ],
    responsibilities: [
      {
        en: "Web and mobile app with AI-powered invoice processing and OCR",
        pl: "Aplikacja web i mobile z przetwarzaniem faktur przez AI i OCR",
      },
      {
        en: "Modular TypeScript architecture on Tamagui, shared between web and mobile",
        pl: "Modularna architektura TypeScript na Tamagui, wspólna dla weba i mobile",
      },
      {
        en: "PostgreSQL query optimisation with Drizzle ORM and indexing",
        pl: "Optymalizacja zapytań PostgreSQL z Drizzle ORM i indeksami",
      },
      { en: "Backend workflows in Python and Temporal", pl: "Procesy backendowe w Pythonie i Temporal" },
    ],
    tech: [
      "Next.js",
      "React",
      "React Native",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "Temporal",
      "tRPC",
      "Drizzle ORM",
      "Tailwind CSS",
      "Google Cloud",
    ],
  },
  {
    title: "SEO & AI Content Platform",
    client: "Rellify",
    url: "https://rellify.com",
    period: { en: "Jan 2025 – Nov 2025", pl: "sty 2025 – lis 2025" },
    problem: {
      en: "Content teams needed faster search-rank analysis and content creation.",
      pl: "Zespoły contentowe potrzebowały szybszej analizy pozycji w wyszukiwarce i tworzenia treści.",
    },
    solution: {
      en: "Rank data and AI writing help in one dashboard.",
      pl: "Dane o pozycjach i pomoc AI w pisaniu w jednym dashboardzie.",
    },
    metrics: [{ value: "3×", label: { en: "faster content generation, client-reported", pl: "szybsze generowanie treści, wg klienta" } }],
    responsibilities: [
      { en: "Interactive SEO dashboard for search-rank analysis", pl: "Interaktywny dashboard SEO do analizy pozycji w wyszukiwarce" },
      { en: "AI-assisted content generation features", pl: "Funkcje generowania treści wspieranego przez AI" },
      { en: "NestJS REST APIs for search-metrics processing", pl: "API REST w NestJS do przetwarzania metryk wyszukiwania" },
      { en: "DynamoDB integration on AWS", pl: "Integracja z DynamoDB na AWS" },
    ],
    tech: ["React", "NestJS", "AWS", "DynamoDB", "Python", "FastAPI"],
  },
  {
    title: "SaaS Desktop Application",
    client: "Zebra Technologies",
    period: { en: "Sep 2022 – Jan 2024", pl: "wrz 2022 – sty 2024" },
    problem: {
      en: "An existing Electron + React SaaS desktop application needed new features, smoother workflows and better reliability.",
      pl:
        "Istniejąca aplikacja desktopowa SaaS (Electron + React) potrzebowała nowych funkcji, " +
        "sprawniejszych procesów i większej niezawodności.",
    },
    solution: {
      en: "Fix what broke in production and smooth out fragile workflows, without pausing new features.",
      pl: "Naprawa tego, co psuło się na produkcji, i usprawnienie kruchych procesów, bez wstrzymywania nowych funkcji.",
    },
    metrics: [
      { value: "−25%", label: { en: "production bugs", pl: "bugów z produkcji" } },
      { value: "Front + back", label: { en: "Electron/React", pl: "Electron/React" } },
    ],
    responsibilities: [
      {
        en: "Development and maintenance of the Electron + React desktop app",
        pl: "Rozwój i utrzymanie aplikacji desktopowej Electron + React",
      },
      { en: "New features and improvements to existing workflows", pl: "Nowe funkcje i usprawnienia istniejących procesów" },
      { en: "Backend work in Node.js, NestJS and PostgreSQL", pl: "Backend w Node.js, NestJS i PostgreSQL" },
      { en: "Debugging, bug fixing and ongoing maintenance", pl: "Debugowanie, naprawa błędów i bieżące utrzymanie" },
    ],
    tech: ["Electron", "React", "Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL"],
  },
  {
    title: "Skyfld SaaS Platform",
    client: "Helm AG",
    url: "https://www.uniumbioscience.com/skyfld/",
    period: { en: "Mar 2019 – May 2021", pl: "mar 2019 – maj 2021" },
    problem: {
      en: "Releases of a financial and agricultural mapping platform took days.",
      pl: "Wydania platformy finansowo-rolniczej z mapami trwały całe dni.",
    },
    solution: {
      en: "Automated releases through one standard CI/CD pipeline on Docker and AWS.",
      pl: "Automatyczne wydania przez jeden ustandaryzowany pipeline CI/CD na Docker i AWS.",
    },
    metrics: [{ value: "<30 min", label: { en: "release time, down from days", pl: "czas wydania zamiast dni" } }],
    responsibilities: [
      { en: "Invoice-processing logic", pl: "Logika przetwarzania faktur" },
      { en: "Geolocation features and real-time push notifications", pl: "Geolokalizacja i powiadomienia push w czasie rzeczywistym" },
      { en: "Standardised CI/CD pipelines on Docker and AWS", pl: "Ustandaryzowane pipeline'y CI/CD na Docker i AWS" },
      { en: "Backend in Node.js, NestJS and Django", pl: "Backend w Node.js, NestJS i Django" },
    ],
    tech: ["Node.js", "NestJS", "React", "Django", "Docker", "AWS", "PostgreSQL"],
  },
];
