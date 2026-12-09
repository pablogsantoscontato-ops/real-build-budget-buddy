<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

- Keep support articles, intent keywords, suggestions and external PDF review guidance in the shared browser-safe knowledge module so help, Atlas and exports agree.
- Keep one browser-persisted UIMessage conversation in the root support widget so route changes do not reset it.
- Generate support replies only from the browser-safe local intent engine; no inference endpoint or Cloud auth middleware is used.
- Load the support UI lazily so its markdown dependencies do not block the budget editor.
- Prerender every public content route because all personalized state is restored in the browser, allowing static hosting without a server.
- Gate the repository basepath with GITHUB_PAGES and prepare only dist/client for Pages; this preserves root-based Lovable hosting and excludes server bundles from static deployment.
- Keep the public route list shared by prerendering and packaging, and use a TanStack SPA shell for identical root and 404 documents; a copied SSR home document cannot reliably hydrate a different requested route.
- Install development dependencies with Bun in Pages CI and disable Nitro deployment for that target; Vite must exist at build time while only static client files are uploaded.
