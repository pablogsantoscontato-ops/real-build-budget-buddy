export const GITHUB_PAGES_BASE = "/real-build-budget-buddy/";
export const PUBLIC_PAGE_PATHS = ["", "detalhes", "historico", "notas", "sobre", "perguntas"] as const;

// Only known, prerendered pages are redirected; missing assets stay missing.
export function pagesFallbackScript(): string {
  return `(() => {
    const base = ${JSON.stringify(GITHUB_PAGES_BASE)};
    const pages = ${JSON.stringify(PUBLIC_PAGE_PATHS)};
    if (!location.pathname.startsWith(base)) return;
    const page = location.pathname.slice(base.length).replace(/\\/$/, "");
    if (!pages.includes(page)) return;
    const target = base + (page ? page + "/" : "") + location.search + location.hash;
    if (target !== location.pathname + location.search + location.hash) location.replace(target);
  })();`;
}