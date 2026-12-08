import { cp, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { GITHUB_PAGES_BASE, PUBLIC_PAGE_PATHS, pagesFallbackScript } from "../src/lib/github-pages.ts";

// TanStack emits the static site into dist/client, alongside server output.
// Validate before replacing dist, and never upload the server bundle.
const root = process.cwd();
const source = resolve(root, "dist/client");
for (const page of PUBLIC_PAGE_PATHS) {
  const html = await readFile(resolve(source, page, "index.html"), "utf8");
  if (!html.includes(`${GITHUB_PAGES_BASE}assets/`)) {
    throw new Error(`Missing GitHub Pages asset base in ${page || "/"}`);
  }
}

const stage = resolve(root, ".pages-stage");
await rm(stage, { recursive: true, force: true });
await mkdir(stage, { recursive: true });
await cp(source, stage, { recursive: true });
await writeFile(resolve(stage, ".nojekyll"), "");
await writeFile(resolve(stage, "404.html"), `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>PC Orçamento · Página não encontrada</title>
  <script>${pagesFallbackScript()}</script>
</head>
<body>
  <h1>Página não encontrada</h1>
  <p>O endereço solicitado não existe.</p>
  <a href="${GITHUB_PAGES_BASE}">Voltar ao PC Orçamento</a>
</body>
</html>
`);
await rm(resolve(root, "dist"), { recursive: true, force: true });
await rename(stage, resolve(root, "dist"));
console.log("GitHub Pages: seis páginas estáticas, assets, .nojekyll e 404.html preparados em dist.");