import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GITHUB_PAGES_BASE, PUBLIC_PAGE_PATHS } from "@/lib/github-pages";

describe("GitHub Pages artifact", () => {
  it("publishes root index and identical 404 without a server bundle", async () => {
    const root = await mkdtemp(join(tmpdir(), "pages-artifact-"));
    try {
      const client = join(root, "dist/client");
      await mkdir(client, { recursive: true });
      await mkdir(join(root, "dist/server"));
      await writeFile(join(root, "dist/server/server.js"), "private server bundle");
      const html = `<script src="${GITHUB_PAGES_BASE}assets/app.js"></script>`;
      await writeFile(join(client, "_shell.html"), html);
      for (const page of PUBLIC_PAGE_PATHS.filter(Boolean)) {
        await mkdir(join(client, page));
        await writeFile(join(client, page, "index.html"), html);
      }
      execFileSync(
        "bun",
        [join(process.cwd(), "scripts/prepare-pages.mjs")],
        { cwd: root, timeout: 30000 },
      );
      expect(await readFile(join(root, "dist/index.html"), "utf8")).toBe(html);
      expect(await readFile(join(root, "dist/404.html"), "utf8")).toBe(
        await readFile(join(root, "dist/index.html"), "utf8"),
      );
      const entries = await readdir(join(root, "dist"));
      expect(entries).not.toContain("server");
      expect(entries).not.toContain("client");
      expect(entries).toContain(".nojekyll");
      for (const page of PUBLIC_PAGE_PATHS.filter(Boolean)) {
        expect(await readFile(join(root, "dist", page, "index.html"), "utf8")).toBe(html);
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
