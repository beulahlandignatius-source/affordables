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

## Imported site (v0.affordablesgh.com)

- Redesigned pages (so far: `/`, `/store`, `/products/*`) are hand-written with normal Tailwind utilities inside a `site-shell` wrapper, with no captured stylesheet; shared product data and the store filter/variant rules live in `src/lib/catalog.ts`; every product route is a thin file rendering `ProductPage` from `src/components/site/product-page.tsx`. Why: the premium redesign replaces captured markup page by page, and the `site-shell` scope supplies the brand tokens.
- Each imported page keeps its own captured markup, popups and hooks inside its route file in `src/routes/`. Why: the site importer re-imports and repairs one route file at a time.
- The menu, announcement strip and footer are shared: `SiteShell` in `src/components/site/site-shell.tsx`, rendered around `<Outlet />` in `__root.tsx`, with links and search entries in `src/lib/site-nav.ts`. Captured headers, banners and footers stay in the route files and are hidden by the `site-shell-hide` CSS layer. Why: the redesign needs one consistent shell across all pages.
- Shared shell elements (portals included) carry the `site-shell` class for their colour tokens and write every utility with `!`. Why: imported pages set their own tokens and reset.
- All pages render the source site's dark theme (`dark` class in `staticData`, dark tokens in the `site-shell` scope). Why: the user wants the original site colours everywhere.
- Captured styles live in `src/styles/pages/<slug>.css` and are injected per route inside CSS layers that include a reset. New UI added to an imported page must use Tailwind important utilities (`pt-20!`). Why: the captured reset layer otherwise zeroes spacing from normal utilities.
- Class strings written with `\x..` escapes are intentional; leave them escaped. Why: they keep Tailwind from regenerating classes that the captured CSS already styles.
- Rebuilt popups and banners take their colours from the `importedDialogTokens` style object in the route file. Why: the root theme tokens in `src/styles.css` are approximations of the source theme.
- Links between imported pages stay plain `<a href>` with the source path. Why: unimported pages must keep their source path on the preview origin.
- Observations and the control ledger for the import are in `.site-import/observations/`. Why: repairs are replayed against them.

- Completed capture records may be archived losslessly as `capture.json.gz`; decompress before re-importing that page. Why: preserving full records in compressed form keeps large imports within the artifact size limit.
