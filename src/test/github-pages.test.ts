import { describe, expect, it } from "vitest";
import { createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "@/routeTree.gen";
import { GITHUB_PAGES_BASE, PUBLIC_PAGE_PATHS, pagesFallbackScript } from "@/lib/github-pages";

describe("GitHub Pages routing", () => {
  it("uses the requested repository base for all six content routes", () => {
    expect(GITHUB_PAGES_BASE).toBe("/real-build-budget-buddy/");
    const router = createRouter({ routeTree, basepath: GITHUB_PAGES_BASE, context: { queryClient: new QueryClient() } });
    for (const page of PUBLIC_PAGE_PATHS) {
      const matches = router.matchRoutes(`${GITHUB_PAGES_BASE}${page ? `${page}/` : ""}`);
      expect(matches.at(-1)?.routeId).toBe(page ? `/${page}` : "/");
    }
    expect(router.buildLocation({ to: "/notas" }).href).toBe("/real-build-budget-buddy/notas");
  });

  it("redirects known extensionless routes and preserves query and fragment", () => {
    const redirects: string[] = [];
    const location = { pathname: "/real-build-budget-buddy/detalhes", search: "?origem=pdf", hash: "#resumo", replace: (url: string) => redirects.push(url) };
    new Function("location", pagesFallbackScript())(location);
    expect(redirects).toEqual(["/real-build-budget-buddy/detalhes/?origem=pdf#resumo"]);
  });

  it("does not redirect missing pages, missing assets or directory indexes", () => {
    for (const pathname of ["/real-build-budget-buddy/inexistente", "/real-build-budget-buddy/assets/missing.png", "/real-build-budget-buddy/notas/", "/other/notas"]) {
      const redirects: string[] = [];
      new Function("location", pagesFallbackScript())({ pathname, search: "", hash: "", replace: (url: string) => redirects.push(url) });
      expect(redirects).toEqual([]);
    }
  });
});