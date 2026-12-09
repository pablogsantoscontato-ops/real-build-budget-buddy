import { describe, expect, it } from "vitest";
import { createRouter, createMemoryHistory } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "@/routeTree.gen";
import { GITHUB_PAGES_BASE, PUBLIC_PAGE_PATHS } from "@/lib/github-pages";

describe("GitHub Pages routing", () => {
  it("uses the requested repository base for all six content routes", () => {
    expect(GITHUB_PAGES_BASE).toBe("/real-build-budget-buddy/");
    for (const page of PUBLIC_PAGE_PATHS) {
      const href = `${GITHUB_PAGES_BASE}${page ? `${page}/` : ""}`;
      const router = createRouter({
        routeTree,
        basepath: GITHUB_PAGES_BASE,
        history: createMemoryHistory({ initialEntries: [href] }),
        context: { queryClient: new QueryClient() },
      });
      const matches = router.matchRoutes(router.latestLocation);
      expect(matches.at(-1)?.routeId).toBe(page ? `/${page}` : "/");
      expect(router.buildLocation({ to: "/notas" }).publicHref).toBe(
        "/real-build-budget-buddy/notas",
      );
    }
  });

  it("matches direct links with or without trailing slashes", () => {
    for (const page of PUBLIC_PAGE_PATHS.filter(Boolean)) {
      for (const suffix of ["", "/"]) {
        const href = `${GITHUB_PAGES_BASE}${page}${suffix}?origem=pdf#resumo`;
        const router = createRouter({
          routeTree,
          basepath: GITHUB_PAGES_BASE,
          history: createMemoryHistory({ initialEntries: [href] }),
          context: { queryClient: new QueryClient() },
        });
        expect(router.matchRoutes(router.latestLocation).at(-1)?.routeId).toBe(`/${page}`);
        expect(router.latestLocation.search).toEqual({ origem: "pdf" });
        expect(router.latestLocation.hash).toBe("resumo");
      }
    }
  });
});
