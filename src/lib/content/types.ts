// A plain string is shown in both languages; an { en, pl } pair is translated.
export type Lang = "en" | "pl";
export type T = string | Record<Lang, string>;
