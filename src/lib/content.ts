// All site copy lives here. A plain string is shown in both languages; an { en, pl } pair is translated.
export type Lang = "en" | "pl";
export type T = string | Record<Lang, string>;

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
  backToTop: { en: "Back to top", pl: "Wróć na górę" },
  hero: {
    badge: { en: "Based in Gliwice, Poland", pl: "Gliwice, Polska" },
    role: "Senior Full-Stack & Mobile Engineer",
    summary: {
      en: "I design, build and maintain web, mobile and desktop products — React and React Native on the front, Node.js and AWS on the back. End-to-end features, direct client collaboration and software that holds up under real load.",
      pl: "Projektuję, buduję i utrzymuję produkty webowe, mobilne i desktopowe — React i React Native na froncie, Node.js i AWS na backendzie. Funkcje end-to-end, bezpośrednia współpraca z klientem i oprogramowanie, które wytrzymuje realne obciążenie.",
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

export const caseStudies: {
  title: string;
  client: T;
  period: T;
  problem: T;
  solution: T;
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
    tech: ["React Native", "React", "Tamagui", "Python", "Temporal", "Drizzle ORM", "PostgreSQL"],
  },
  {
    title: "SEO & AI Content Platform",
    client: "Rellify",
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
      pl: "Istniejąca aplikacja desktopowa SaaS (Electron + React) potrzebowała nowych funkcji, sprawniejszych procesów i większej niezawodności.",
    },
    solution: {
      en: "Fix what broke in production and smooth out fragile workflows, without pausing new features.",
      pl: "Naprawa tego, co psuło się na produkcji, i usprawnienie kruchych procesów, bez wstrzymywania nowych funkcji.",
    },
    metrics: [
      { value: "−25%", label: { en: "production bugs", pl: "bugów z produkcji" } },
      { value: "Front + back", label: { en: "Electron/React and Node.js/NestJS", pl: "Electron/React i Node.js/NestJS" } },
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

export const experience: {
  period: T;
  company: string;
  type: T;
  projects: { name: string; client?: T; text: T }[];
}[] = [
  {
    period: { en: "Dec 2025 – present", pl: "gru 2025 – obecnie" },
    company: "Future Processing",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    projects: [
      {
        name: "Tech-Travel Platform",
        client: { en: "Global UK-based company", pl: "Globalna firma z UK" },
        text: {
          en: "Anti-fraud team on a high-load platform processing millions of transactions.",
          pl: "Zespół anti-fraud na wysoko obciążonej platformie przetwarzającej miliony transakcji.",
        },
      },
    ],
  },
  {
    period: { en: "Feb 2024 – Oct 2026", pl: "lut 2024 – paź 2026" },
    company: "Freelance",
    type: {
      en: "Independent B2B contractor · multiple clients, part-time since Dec 2025",
      pl: "Własna działalność B2B · wielu klientów, od gru 2025 w niepełnym wymiarze",
    },
    projects: [
      {
        name: "AI-Powered Accounting Platform",
        client: { en: "Swedish fintech", pl: "Szwedzki fintech" },
        text: {
          en: "Web & mobile app with AI invoice processing and OCR.",
          pl: "Aplikacja web i mobile z przetwarzaniem faktur przez AI i OCR.",
        },
      },
      {
        name: "Mobile Medical Application",
        client: "Vidal MMI",
        text: {
          en: "Ionic + React healthcare app. Redesigned search with WCAG requirements in mind and fixed offline data sync, helping bring the crash rate below 0.2% on iOS and Android.",
          pl: "Aplikacja medyczna w Ionic + React. Przeprojektowana wyszukiwarka zgodna z WCAG i naprawiona synchronizacja offline, co pomogło obniżyć crash rate poniżej 0,2% na iOS i Androidzie.",
        },
      },
      {
        name: "Real-Time Translation Platform",
        client: "MVP",
        text: {
          en: "Web features and backend integrations for real-time translation in online meetings and phone calls (React, Python, FastAPI, AWS).",
          pl: "Funkcje webowe i integracje backendowe do tłumaczenia na żywo podczas spotkań online i rozmów telefonicznych (React, Python, FastAPI, AWS).",
        },
      },
      {
        name: "SEO & AI Content Platform",
        client: "Rellify",
        text: { en: "SEO dashboard and AI-assisted content generation.", pl: "Dashboard SEO i generowanie treści wspierane przez AI." },
      },
      {
        name: "Industrial Fluid-Flow Monitoring",
        text: {
          en: "Built the data-visualisation foundation of an industrial monitoring app, plotting thousands of data points smoothly (React, Next.js, NestJS, InfluxDB).",
          pl: "Fundament wizualizacji danych w aplikacji do monitoringu przemysłowego, płynnie rysujący tysiące punktów pomiarowych (React, Next.js, NestJS, InfluxDB).",
        },
      },
      {
        name: "Gamified Fitness & Event Platform",
        text: {
          en: "Mobile features, backend and API integrations connecting virtual challenges with real-world achievements (React Native, NestJS, AWS, PostgreSQL).",
          pl: "Funkcje mobilne, backend i integracje API łączące wirtualne wyzwania z realnymi osiągnięciami (React Native, NestJS, AWS, PostgreSQL).",
        },
      },
    ],
  },
  {
    period: { en: "Sep 2022 – Jan 2024", pl: "wrz 2022 – sty 2024" },
    company: "Software Interactive",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    projects: [
      {
        name: "SaaS Desktop Application",
        client: "Zebra Technologies",
        text: {
          en: "Electron + React desktop app: new features, better workflows, higher reliability.",
          pl: "Aplikacja desktopowa Electron + React: nowe funkcje, lepsze procesy, większa niezawodność.",
        },
      },
    ],
  },
  {
    period: { en: "Jun 2021 – Aug 2022", pl: "cze 2021 – sie 2022" },
    company: "Bitnoise",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    projects: [
      {
        name: "High-Performance E-Commerce",
        client: "Ursa Major",
        text: {
          en: "One of several client projects: a high-performance e-commerce site focused on fast page loads and frontend performance (React, Tailwind CSS, Vercel).",
          pl: "Jeden z kilku projektów dla klientów: wydajny sklep internetowy z naciskiem na szybkie ładowanie i wydajność frontendu (React, Tailwind CSS, Vercel).",
        },
      },
    ],
  },
  {
    period: { en: "Mar 2019 – May 2021", pl: "mar 2019 – maj 2021" },
    company: "Moodup Team",
    type: { en: "B2B contractor", pl: "Kontrakt B2B" },
    projects: [
      {
        name: "Skyfld SaaS Platform",
        client: "Helm AG",
        text: {
          en: "Invoice processing, geolocation and push notifications; CI/CD on Docker & AWS.",
          pl: "Przetwarzanie faktur, geolokalizacja i powiadomienia push; CI/CD na Docker i AWS.",
        },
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
