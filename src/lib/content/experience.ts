// Experience timeline, languages and the "beyond code" list.
import type { T } from "./types";

const full: T = { en: "full-time", pl: "pełny etat" };
const part: T = { en: "part-time", pl: "niepełny etat" };

export const experience: {
  period: T;
  company: string;
  type: T;
  note: T;
  projects: { name: string; client?: T; url?: string; period: T; load: T; industry: T; text: T; tech: string[] }[];
}[] = [
  {
    period: { en: "Dec 2025 – present", pl: "gru 2025 – obecnie" },
    company: "Future Processing",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    note: {
      en: "Placed in the anti-fraud team of a global UK-based tech-travel company.",
      pl: "W zespole anti-fraud globalnej firmy tech-travel z UK.",
    },
    projects: [
      {
        name: "Tech-Travel Platform",
        client: { en: "Global UK-based company", pl: "Globalna firma z UK" },
        period: { en: "Dec 2025 – present", pl: "gru 2025 – obecnie" },
        load: full,
        industry: { en: "Travel, loyalty & insurance", pl: "Podróże, lojalność i ubezpieczenia" },
        text: {
          en: "Anti-fraud team on a high-load platform processing millions of transactions.",
          pl: "Zespół anti-fraud na wysoko obciążonej platformie przetwarzającej miliony transakcji.",
        },
        tech: ["React", "Node.js", "TypeScript", "JavaScript", "AWS Lambda", "REST APIs", "SnapLogic", ".NET"],
      },
    ],
  },
  {
    period: { en: "Feb 2024 – Oct 2026", pl: "lut 2024 – paź 2026" },
    company: "Freelance",
    type: { en: "Independent B2B contractor · multiple clients", pl: "Własna działalność B2B · wielu klientów" },
    note: {
      en: "Full-time until Dec 2025, then part-time alongside Future Processing.",
      pl: "Na pełen etat do gru 2025, potem w niepełnym wymiarze obok Future Processing.",
    },
    projects: [
      {
        name: "AI-Powered Accounting Platform",
        client: { en: "Swedish fintech", pl: "Szwedzki fintech" },
        period: { en: "Apr 2026 – Oct 2026", pl: "kwi 2026 – paź 2026" },
        load: part,
        industry: "Fintech",
        text: {
          en:
            "Web and mobile app that turns invoices from email and uploads into bookkeeping-ready data. " +
            "I built AI-powered OCR extraction, receipt-to-card-transaction matching and fault-tolerant background sync " +
            "on Temporal, so no document gets silently lost.",
          pl:
            "Aplikacja web i mobile, która zamienia faktury z e-maili i przesłanych plików w dane gotowe do księgowania. " +
            "Zbudowałem ekstrakcję danych przez AI i OCR, dopasowywanie paragonów do transakcji kartowych " +
            "oraz odporną na awarie synchronizację w tle na Temporal, żeby żaden dokument nie zginął po cichu.",
        },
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
        name: "Gelbe Liste",
        client: "Vidal MMI",
        url: "https://www.gelbe-liste.de",
        period: { en: "Nov 2025 – May 2026", pl: "lis 2025 – maj 2026" },
        load: part,
        industry: { en: "Healthcare", pl: "Medycyna" },
        text: {
          en:
            "Mobile drug-information app for healthcare professionals. " +
            "Redesigned search with WCAG requirements in mind and fixed offline data sync, " +
            "helping bring the crash rate below 0.2% on iOS and Android.",
          pl:
            "Aplikacja mobilna z informacjami o lekach dla profesjonalistów medycznych. " +
            "Przeprojektowana wyszukiwarka zgodna z WCAG i naprawiona synchronizacja offline, " +
            "co pomogło obniżyć crash rate poniżej 0,2% na iOS i Androidzie.",
        },
        tech: ["React", "Ionic", "TypeScript", "JavaScript", "HTML", "CSS", "REST APIs"],
      },
      {
        name: "Real-Time Translation Platform",
        client: "MVP",
        period: { en: "Oct 2025 – Nov 2025", pl: "paź 2025 – lis 2025" },
        load: part,
        industry: { en: "Communication", pl: "Komunikacja" },
        text: {
          en: "Web features and backend integrations for real-time translation in online meetings and phone calls.",
          pl: "Funkcje webowe i integracje backendowe do tłumaczenia na żywo podczas spotkań online i rozmów telefonicznych.",
        },
        tech: ["React", "TypeScript", "Python", "FastAPI", "AWS", "Tailwind CSS"],
      },
      {
        name: "SEO & AI Content Platform",
        client: "Rellify",
        url: "https://rellify.com",
        period: { en: "Jan 2025 – Nov 2025", pl: "sty 2025 – lis 2025" },
        load: full,
        industry: { en: "SEO & marketing", pl: "SEO i marketing" },
        text: { en: "SEO dashboard and AI-assisted content generation.", pl: "Dashboard SEO i generowanie treści wspierane przez AI." },
        tech: [
          "React",
          "TypeScript",
          "Node.js",
          "NestJS",
          "AWS",
          "Python",
          "FastAPI",
          "DynamoDB",
          "PostgreSQL",
          "Tailwind CSS",
          "REST APIs",
        ],
      },
      {
        name: "Industrial Fluid-Flow Monitoring",
        period: { en: "Feb 2024 – Dec 2024", pl: "lut 2024 – gru 2024" },
        load: part,
        industry: { en: "Industry", pl: "Przemysł" },
        text: {
          en: "Built the data-visualisation foundation of an industrial monitoring app, plotting thousands of data points smoothly.",
          pl: "Fundament wizualizacji danych w aplikacji do monitoringu przemysłowego, płynnie rysujący tysiące punktów pomiarowych.",
        },
        tech: ["React", "TypeScript", "NestJS", "Next.js", "Redux", "InfluxDB", "REST APIs"],
      },
      {
        name: "Gamified Fitness & Event Platform",
        period: { en: "Feb 2024 – Dec 2024", pl: "lut 2024 – gru 2024" },
        load: part,
        industry: { en: "Fitness & events", pl: "Fitness i wydarzenia" },
        text: {
          en: "Mobile features, backend and API integrations connecting virtual challenges with real-world achievements.",
          pl: "Funkcje mobilne, backend i integracje API łączące wirtualne wyzwania z realnymi osiągnięciami.",
        },
        tech: ["React Native", "TypeScript", "NestJS", "Redux", "AWS", "PostgreSQL", "REST APIs"],
      },
    ],
  },
  {
    period: { en: "Sep 2022 – Jan 2024", pl: "wrz 2022 – sty 2024" },
    company: "Software Interactive",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    note: {
      en: "The whole engagement on one product for Zebra Technologies.",
      pl: "Cały kontrakt przy jednym produkcie dla Zebra Technologies.",
    },
    projects: [
      {
        name: "SaaS Desktop Application",
        client: "Zebra Technologies",
        period: { en: "Sep 2022 – Jan 2024", pl: "wrz 2022 – sty 2024" },
        load: full,
        industry: { en: "Enterprise SaaS", pl: "SaaS dla firm" },
        text: {
          en: "Electron + React desktop app: new features, better workflows, higher reliability.",
          pl: "Aplikacja desktopowa Electron + React: nowe funkcje, lepsze procesy, większa niezawodność.",
        },
        tech: ["Electron", "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "NestJS", "PostgreSQL", "REST APIs"],
      },
    ],
  },
  {
    period: { en: "Jun 2021 – Aug 2022", pl: "cze 2021 – sie 2022" },
    company: "Bitnoise",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    note: {
      en: "Several client projects; the most notable is below.",
      pl: "Kilka projektów dla klientów; najważniejszy poniżej.",
    },
    projects: [
      {
        name: "High-Performance E-Commerce",
        client: "Ursa Major",
        url: "https://ursamajor.com",
        period: { en: "Jun 2021 – Aug 2022", pl: "cze 2021 – sie 2022" },
        load: full,
        industry: "E-commerce",
        text: {
          en: "High-performance online store focused on fast page loads and frontend performance.",
          pl: "Wydajny sklep internetowy z naciskiem na szybkie ładowanie i wydajność frontendu.",
        },
        tech: ["React", "TypeScript", "Vercel", "Tailwind CSS", "JavaScript"],
      },
    ],
  },
  {
    period: { en: "Mar 2019 – May 2021", pl: "mar 2019 – maj 2021" },
    company: "Moodup Team",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    note: {
      en: "A two-year engagement on Helm AG's Skyfld platform.",
      pl: "Dwa lata przy platformie Skyfld dla Helm AG.",
    },
    projects: [
      {
        name: "Skyfld SaaS Platform",
        client: "Helm AG",
        url: "https://www.uniumbioscience.com/skyfld/",
        period: { en: "Mar 2019 – May 2021", pl: "mar 2019 – maj 2021" },
        load: full,
        industry: { en: "Agritech & finance", pl: "Agritech i finanse" },
        text: {
          en: "Invoice processing, geolocation and push notifications; CI/CD on Docker & AWS.",
          pl: "Przetwarzanie faktur, geolokalizacja i powiadomienia push; CI/CD na Docker i AWS.",
        },
        tech: [
          "TypeScript",
          "Node.js",
          "NestJS",
          "Express.js",
          "React",
          "Python",
          "Django",
          "Redux",
          "AWS",
          "Docker",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "REST APIs",
        ],
      },
    ],
  },
];

export const languages: T[] = [
  { en: "Polish — native", pl: "Polski — ojczysty" },
  { en: "English — B2", pl: "Angielski — B2" },
];

export const beyondCode: T[] = [
  { en: "Direct client collaboration", pl: "Bezpośrednia współpraca z klientem" },
  { en: "Cross-functional delivery with QA & UX/UI", pl: "Praca z QA i UX/UI w zespołach interdyscyplinarnych" },
  { en: "Mentoring and interviewing interns", pl: "Mentoring i rekrutacja stażystów" },
  { en: "AI-assisted development (Claude Code, Cursor, Copilot)", pl: "Programowanie wspierane AI (Claude Code, Cursor, Copilot)" },
];
