// Interface copy, contact details and the tech stack.
export const profile = {
  name: "Bartłomiej Baryń",
  email: "bartlomiej.baryn@gmail.com",
  linkedin: "https://www.linkedin.com/in/baryn-6337b7105",
  github: "https://github.com/bbaryn",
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
    location: { en: "Gliwice, Poland", pl: "Gliwice, Polska" },
    role: "Senior Software Engineer",
    focus: "Web, Mobile & Desktop (React, React Native, Node.js)",
    summary: {
      en:
        "Senior engineer building web, mobile and desktop products end to end. " +
        "Recently: real-time anti-fraud validation on a high-load travel platform, " +
        "and an AI accounting app sharing one TypeScript codebase across web and mobile.",
      pl:
        "Senior engineer budujący produkty webowe, mobilne i desktopowe od interfejsu po bazę danych. " +
        "Ostatnio: walidacja anti-fraud w czasie rzeczywistym na wysoko obciążonej platformie travel " +
        "i aplikacja księgowa z AI, która dzieli jeden kod TypeScript między web i mobile.",
    },
    ctaWork: { en: "View projects", pl: "Zobacz projekty" },
    ctaContact: { en: "Get in touch", pl: "Kontakt" },
  },
  overview: {
    eyebrow: { en: "Overview", pl: "W skrócie" },
    title: { en: "I own features from the interface to the database.", pl: "Odpowiadam za funkcje od interfejsu po bazę danych." },
    areas: [
      {
        title: { en: "High-load systems", pl: "Systemy o dużym obciążeniu" },
        text: {
          en:
            "Real-time validation on AWS Lambda and Node.js for a platform processing millions of transactions, " +
            "with low latency and fault tolerance.",
          pl:
            "Walidacja w czasie rzeczywistym na AWS Lambda i Node.js dla platformy z milionami transakcji, " +
            "z niskimi opóźnieniami i odpornością na awarie.",
        },
      },
      {
        title: { en: "Web and mobile from one codebase", pl: "Web i mobile z jednego kodu" },
        text: {
          en: "React, React Native and a shared TypeScript architecture: 75%+ of the code shared between web and mobile.",
          pl: "React, React Native i wspólna architektura TypeScript: ponad 75% kodu wspólne dla weba i mobile.",
        },
      },
      {
        title: { en: "Data and reliability", pl: "Dane i niezawodność" },
        text: {
          en: "PostgreSQL tuning, durable background jobs on Temporal, and CI/CD that cut releases from days to under 30 minutes.",
          pl: "Optymalizacja PostgreSQL, trwałe zadania w tle na Temporal i CI/CD, które skróciło wydania z dni do niecałych 30 minut.",
        },
      },
    ],
    stackTitle: { en: "Core stack", pl: "Główny stack" },
    statusTitle: { en: "Status", pl: "Status" },
    availability: { en: "Availability", pl: "Dostępność" },
    // shortcut: availability is static copy; update it here when it changes
    availabilityValue: { en: "Open to B2B projects & consulting", pl: "Otwarty na projekty B2B i konsultacje" },
    location: { en: "Location", pl: "Lokalizacja" },
    experience: { en: "Commercial experience", pl: "Doświadczenie komercyjne" },
    experienceValue: { en: "7+ years", pl: "7+ lat" },
    localTime: { en: "Local time", pl: "Czas lokalny" },
  },
  work: {
    eyebrow: "Case studies",
    title: { en: "Selected projects & business impact", pl: "Wybrane projekty i ich wpływ na biznes" },
    note: {
      en: "Results are team outcomes I contributed to.",
      pl: "Wyniki to efekty pracy zespołów, w których działałem.",
    },
    problem: "Problem",
    solution: { en: "Solution", pl: "Rozwiązanie" },
    responsibilities: { en: "Responsibilities", pl: "Zakres odpowiedzialności" },
    stack: "Stack",
    view: { en: "Case study view", pl: "Widok case study" },
    views: [
      { en: "Business", pl: "Biznes" },
      { en: "Under the hood", pl: "Pod maską" },
    ],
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
    copy: { en: "Copy email", pl: "Kopiuj e-mail" },
    copied: { en: "Copied", pl: "Skopiowano" },
    title: {
      en: "Need help with React/Node architecture or scaling your product? Let's talk.",
      pl: "Potrzebujesz pomocy z architekturą React/Node albo ze skalowaniem produktu? Porozmawiajmy.",
    },
  },
};

// Core technologies where I make architectural decisions (also feeds JSON-LD knowsAbout).
export const coreStack = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "React Native",
  "Redux",
  "Tailwind CSS",
  "Node.js",
  "NestJS",
  "REST APIs",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Temporal",
  "tRPC",
  "AWS",
  "Docker",
];
