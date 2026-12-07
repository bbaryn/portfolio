// jsdom has no window.matchMedia (used by viewTransition: the language and theme switches).
// Reporting "prefers-reduced-motion" keeps tests free of animations and view transitions.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: query.includes("reduced-motion"),
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
