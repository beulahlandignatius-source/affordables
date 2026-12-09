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

- Every public page is hand-written with normal Tailwind utilities inside a `site-shell` wrapper; no captured markup or captured stylesheets remain. Why: the premium redesign replaced the imported pages, and the `site-shell` scope supplies the brand tokens.
- Shared product data and the store filter/variant rules live in `src/lib/catalog.ts`; every product route is a thin file rendering `ProductPage` from `src/components/site/product-page.tsx`. Why: one layout for all products.
- Supporting pages are built from `src/components/site/page-kit.tsx` (`Page`, `PageHero`, `Band`, `DocPage`, `MissingPage`, `pageHead`, `DARK_DOCUMENT`, shared class strings); their text and filter rules (FAQ, articles, guides, contact details, reviews) live in `src/lib/site-content.ts`. Why: one look and one source of copy across pages.
- Article and guide routes are thin files rendering `ArticlePage` / `GuidePage`; guide bodies are static HTML in `src/content/guides/*.html` imported with `?raw` and styled by the `site-prose` utility in `src/styles.css`. Why: long guide text stays verbatim from the source site.
- Sign-in pages use `AuthLayout` and render without the shared shell (`isBarePath`). Why: they are full-screen.
- Forms and account, review and camera-upload actions are demo-only and show a `PreviewNote`. Why: the project is a design prototype with no backend.
- The cart lives in `src/lib/cart.ts`: pure rules (`addLine`, `summarise`, promo codes, free-delivery amount) plus a browser store read with `useCart()` and changed through `cart.*`; it is saved on the device and prices are always re-read from the catalog. Cart UI (`CartLink`, `CartDrawer`, row/promo/total parts) is in `src/components/site/cart.tsx`, shared by the slide-out panel and `/cart`. Why: one cart for every page, no account needed, and saved data can never change a price.
- Lens types, their prices, prescription validation and frame measurements live in `src/lib/lenses.ts`; the product page uses `LensPicker` / `FrameSize` from `src/components/site/lens-picker.tsx` for products with `prescription: true`, and a cart row carries the choice as `lens`. Why: one set of lens rules for the product page, the cart and later checkout.
- The menu, announcement strip and footer are shared: `SiteShell` in `src/components/site/site-shell.tsx`, rendered around `<Outlet />` in `__root.tsx`, with links and search entries in `src/lib/site-nav.ts`. Why: one consistent shell across all pages.
- All pages render the source site's dark theme (`DARK_DOCUMENT` in `staticData`, dark tokens in the `site-shell` scope). Why: the user wants the original site colours everywhere.
- Paths the source site answers with its own 404 (`/faq`, `/prescriptions`) render `MissingPage`. Why: content stays as on the source.
- Observations and the control ledger for the import are in `.site-import/observations/`; capture records may be archived as `capture.json.gz`. Why: they record what the source site showed.
- The shop front page (`/store`) adds the `shop-front` class beside `site-shell`; it alone turns actions blue (source brand scale, hue 240). Why: the user wants the old site's blue on the shop front only.
- Product names, labels, codes and photos in `src/lib/catalog.ts` must not contain "test" (a test in `src/test/catalog.test.ts` enforces it); product slugs keep their source paths. Why: the prototype must read as a real shop without breaking links.
- Motion comes from the `anim-*` utilities in `src/styles.css` (`anim-rise` with `--i` stagger, `anim-marquee`, `anim-bob`, `anim-float`, `anim-shine`, `anim-pulse`, `anim-road`); each one switches off under reduced motion. Why: one motion vocabulary across menu, shop front and order tracking.
- The shared menu is a full-width bar fixed under the announcement strip: one row on phones (56px), two rows from `lg` (about 109px); page tops must clear it. The home page (`/`) alone gets a floating rounded menu bar (56px, 60px from `lg`, inset 8-12px from the top) that turns more solid after scrolling. No bottom tab bar anywhere. Why: marketplace-style header with inline search; the user asked for a better home menu and had the bottom bar removed.
- Checkout rules (regions and fees, branches, payment methods, validation, order pricing) live in `src/lib/checkout.ts`; `placeOrder` (`src/lib/checkout.functions.ts`) re-prices the cart from the catalog and saves the order with the admin client, the only writer to `orders`. The full order is kept on the shopper's device for `/order-confirmed/$reference`; there is no public endpoint that reads order details. Why: guest checkout without accounts, no trust in browser prices, no customer data readable from outside.
- Printing hides anything marked `data-site-shell` or `data-no-print` and switches the `site-shell` tokens to dark ink on white (`@media print` in `src/styles.css`). Why: the invoice prints cleanly from the dark site.
- Order tracking is the one live feature: `trackOrder` (`src/lib/orders.functions.ts`) calls the `track_order` database function; `orders` has no public policies. Why: a shopper may see one order only with its number and email.
- Scroll-in reveals and the midnight countdown come from `src/components/site/motion.tsx` (`Reveal`, `useMidnightCountdown`); `Reveal` hides only content below the fold after load. Why: content stays visible without scripts and under reduced motion.
- The shop front's top slider is `ShowcaseSlider` (`src/components/site/showcase-slider.tsx`); it auto-advances with a pause button and takes card colours from the `--tone-*` tokens in the `shop-front` scope. Why: auto-moving content needs a stop control and token colours.
- The home page top section shows one cut-out person at a time in a swipeable scroll-snap row (transparent CDN assets `src/assets/hero-cutout-*.webp.asset.json`), with the floating product cards fixed on top; the photos carry no backdrop shape. The `glass` / `glass-water` utilities and `--aqua` token stay for the product preview. The row advances by itself with a pause button, and the floating cards swap products per person (`heroCardProduct`). Why: the user wants the original top design with more people and nothing gold behind them.
- Product links on `/` and `/store` open a half-screen preview: wrap the page in `PeekProvider` and pass `usePeek(product)` as the link's `onClick` (`src/components/site/product-peek.tsx`); outside a provider the link navigates normally. Why: one tap animation for every product tile without changing product pages.
- No star-rating icons on the home page, shop front or product tiles. Why: the user had them removed.
- Product code lookup (`/sku-lookup`, code kept in `?code=`) uses `lookupSku` in `src/lib/catalog.ts`; codes compare without case, spaces or dashes. Why: one rule for finding a variant by its code.
- The shop's filter panel (one Filter button on `/store`) reads `shopFacets()`, `PRICE_BANDS` and `SORT_CHOICES` from `src/lib/catalog.ts`; choices live in the URL (`f`, `price`, `sort`) and only values present in the catalog are offered. Why: filters stay hidden until asked for and never list an empty choice.
- Liquid glass comes from four utilities in `src/styles.css`: `glass-bar` (menus, phone buy bar), `glass-sheet` (dialogs, slide-out panels), `glass-chip` (small controls and labels over photos) and `glass-veil` (dialog backdrops); never put product details, prices or form fields on glass. Why: one glass vocabulary, readable shopping content.
- No decorative background patterns (grid lines, dots) and no star or sparkle icons; ratings render as a number out of 5 (`Rating`). Why: the user had them removed site-wide.
- Page changes fade in through the keyed `anim-page` wrapper in `SiteShell`; gallery, tab and price changes use `anim-swap`, feedback icons `anim-pop`; `useScrollDepth` (`motion.tsx`) feeds `--scroll` for depth on the home top section. Why: one motion set that switches off under reduced motion.
- On product pages, options with one value are listed as facts and only options with several values become buttons. Why: frame details read as specifications, not fake choices.
- Every product has a gallery (main photo, second angle, worn, one photo per other colour) and colour variants built with `gallery()` / `colourways()` in `src/lib/catalog.ts`; extra photos are hosted files pointed to from `src/assets/products/<key>-<shot>.webp.asset.json`, and `colourPhotos`, `productPhoto()`, `colourOption()` and `SWATCHES` are the only way UI finds a colour's photo or swatch. Why: tiles, preview, product page, cart and checkout must show the same photo for a colour.
- Product tiles are an `article` whose name link is stretched over the tile; swatch buttons sit above it and never nest inside the link. Why: a colour tap must not open the product.
- Installable app: `public/manifest.webmanifest` plus icons in `public/`; offline support is generated by `vite-plugin-pwa` in `vite.config.ts` and registered only by `registerAppWorker()` in `src/lib/pwa.ts`, which refuses previews, frames, development and `?sw=off`. `InstallPrompt` (`src/components/site/install-prompt.tsx`) is the only install UI. Why: a worker in a preview serves stale pages.
