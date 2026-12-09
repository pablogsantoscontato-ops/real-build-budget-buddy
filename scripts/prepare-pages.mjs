import { cp, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { GITHUB_PAGES_BASE, PUBLIC_PAGE_PATHS } from "../src/lib/github-pages.ts";

// TanStack emits the static site into dist/client, alongside server output.
// Validate before replacing dist, and never upload the server bundle.
const root = process.cwd();
const source = resolve(root, "dist/client");
for (const page of PUBLIC_PAGE_PATHS) {
  const html = await readFile(resolve(source, page ? `${page}/index.html` : "_shell.html"), "utf8");
  if (!html.includes(`${GITHUB_PAGES_BASE}assets/`)) {
    throw new Error(`Missing GitHub Pages asset base in ${page || "/"}`);
  }
}

const stage = resolve(root, ".pages-stage");
await rm(stage, { recursive: true, force: true });
await mkdir(stage, { recursive: true });
await cp(source, stage, { recursive: true });
// The same SPA shell at / and /404.html loads the current route in the browser.
// Other pages retain their prerendered directory indexes for direct static reads.
await cp(resolve(stage, "_shell.html"), resolve(stage, "index.html"));
await cp(resolve(stage, "index.html"), resolve(stage, "404.html"));
await rm(resolve(stage, "_shell.html"));
await writeFile(resolve(stage, ".nojekyll"), "");
await rm(resolve(root, "dist"), { recursive: true, force: true });
await rename(stage, resolve(root, "dist"));
console.log(
  "GitHub Pages: seis páginas estáticas, assets, .nojekyll e 404.html preparados em dist.",
);
