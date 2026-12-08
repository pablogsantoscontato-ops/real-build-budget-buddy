// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { GITHUB_PAGES_BASE, PUBLIC_PAGE_PATHS } from "./src/lib/github-pages";

// GitHub's workflow opts into the repository subpath; Lovable preview stays at /.
const base = process.env["GITHUB_PAGES"] === "true" ? GITHUB_PAGES_BASE : "/";

export default defineConfig({
  vite: { base },
  tanstackStart: {
    router: { basepath: base },
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    pages: PUBLIC_PAGE_PATHS.map((page) => ({ path: `${base}${page}` })),
    prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false },
  },
});
