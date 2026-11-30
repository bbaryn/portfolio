// The architecture diagram in Overview: the request path I usually own, end to end. Notes come from real projects.
export const architecture = {
  title: { en: "Typical architecture", pl: "Typowa architektura" },
  hint: { en: "Hover or click a step", pl: "Najedź lub kliknij krok" },
  nodes: [
    {
      name: { en: "Client", pl: "Klient" },
      tech: "React · Next.js · React Native",
      note: {
        en: "One TypeScript codebase for web and mobile: 75%+ of the code shared.",
        pl: "Jeden kod TypeScript dla weba i mobile: ponad 75% kodu wspólne.",
      },
    },
    {
      name: "API",
      tech: "Node.js · NestJS · tRPC · REST API · GraphQL",
      note: {
        en: "Typed contracts from client to server: a schema change breaks the build, not production.",
        pl: "Typowane kontrakty od klienta po serwer: zmiana schematu psuje build, a nie produkcję.",
      },
    },
    {
      name: { en: "Workers", pl: "Zadania w tle" },
      tech: "Temporal · AWS Lambda",
      note: {
        en: "Durable background jobs with retries: a failed step resumes instead of starting over.",
        pl: "Trwałe zadania w tle z ponowieniami: nieudany krok wznawia się, zamiast startować od zera.",
      },
    },
    {
      name: { en: "Database", pl: "Baza danych" },
      tech: "PostgreSQL · MongoDB · ORM",
      note: {
        en: "Indexes and query tuning where the load actually is.",
        pl: "Indeksy i optymalizacja zapytań tam, gdzie faktycznie jest obciążenie.",
      },
    },
  ],
  // the layer under all the steps above
  cloud: {
    name: { en: "Cloud", pl: "Chmura" },
    tech: "AWS · Google Cloud · Docker",
    note: {
      en: "Containers and CI/CD pipelines: releases cut from days to under 30 minutes.",
      pl: "Kontenery i pipeline'y CI/CD: wydania skrócone z dni do niecałych 30 minut.",
    },
  },
};
