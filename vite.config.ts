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
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      // Offline support for the published shop. The worker is registered only by src/lib/pwa.ts,
      // never in development or previews; the manifest is the hand-written public/manifest.webmanifest.
      VitePWA({
        registerType: "autoUpdate",
        injectRegister: null,
        devOptions: { enabled: false },
        filename: "sw.js",
        outDir: "dist/client",
        manifest: false,
        workbox: {
          navigateFallback: null,
          globPatterns: ["**/*.{js,css,woff2}"],
          runtimeCaching: [
            // Pages: always try the network first, fall back to the last copy when offline.
            { urlPattern: ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/~oauth"), handler: "NetworkFirst" },
            // Built files carry a fingerprint in their name, so a saved copy never goes stale.
            { urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/assets/"), handler: "CacheFirst", options: { cacheName: "built-assets", expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 } } },
            // Product and page photos: show the saved copy at once and refresh it in the background.
            { urlPattern: ({ request, sameOrigin }) => sameOrigin && request.destination === "image", handler: "StaleWhileRevalidate", options: { cacheName: "photos", expiration: { maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 30 } } },
          ],
        },
      }),
    ],
  },
});
