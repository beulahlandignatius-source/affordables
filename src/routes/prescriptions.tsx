import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/prescriptions.css?raw";

export const Route = createFileRoute("/prescriptions")({
  head: () => ({ meta: [{"title": "Prescriptions unavailable — AffordablesGH"}, {"name": "description", "content": "The original AffordablesGH prescriptions page is currently unavailable."}, {"property": "og:title", "content": "Prescriptions unavailable — AffordablesGH"}, {"property": "og:description", "content": "The original AffordablesGH prescriptions page is currently unavailable."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-source-popup": "open", "data-sveltekit-preload-data": "hover", "style": { pointerEvents: "none", overflow: "hidden" } } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div style={{ display: "contents" }} data-site-import-carousel-root="0">
        <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
        <div className={"flex min-h-screen items-center justify-center \x62g-linear-to-b \x66rom-gray-50 \x74o-gray-100 px-4"}>
          <div className={"max-w-2xl \x73pace-y-6 text-center"}>
            <h1 className="text-9xl font-bold text-primary">404</h1>
            <h2 className="text-3xl font-semibold text-gray-800">Not found: /prescriptions</h2>
            <p className="text-lg text-gray-600">The page you're looking for doesn't exist or has been moved.</p>
            <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-10 rounded-md px-6 \x68as-[>\x73vg]:\x70x-4 mt-6"} data-slot="button" href="/">{" "}<svg className="mr-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg> Back to Home</a>
          </div>
        </div>
        <button className={"help-button fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full \x62order \x62g-background px-4 py-2 text-sm font-medium text-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} type="button" aria-label="Help">
          <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
          <span>Help</span>
        </button>
        <div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true" />
      </div>
      <div className={"fixed inset-0 z-[70] \x62g-black/\x360 \x64ata-[\x73tate=\x63losed]:\x61nimate-out \x64ata-[\x73tate=\x63losed]:\x66ade-out-0 \x64ata-[\x73tate=\x6fpen]:\x61nimate-in \x64ata-[\x73tate=\x6fpen]:\x66ade-in-0"} style={{ pointerEvents: "auto", "--bits-dialog-depth": "0", "--bits-dialog-nested-count": "0" } as CSSProperties} id="bits-c3" data-dialog-overlay="" data-state="open" />
      <div className={"fixed top-[8vh] left-1/2 z-[70] flex max-h-[84vh] w-[calc(100%-2rem)] max-w-xl \x2dtranslate-x-1/\x32 flex-col overflow-hidden rounded-xl \x62order \x62g-background text-foreground \x73hadow-lg"} style={{ pointerEvents: "auto", "--bits-dialog-depth": "0", "--bits-dialog-nested-count": "0" } as CSSProperties} aria-label="Help" id="bits-c4" role="dialog" aria-modal="true" tabIndex={-1} data-state="open" aria-describedby="bits-c6" aria-labelledby="bits-c5">
        <div className={"\x73r-only"} id="bits-c5" role="heading" aria-level={2} data-state="open">Help</div>
        <div className={"\x73r-only"} id="bits-c6" data-state="open">Ask a question to find answers, guides and ways to contact us.</div>
        <div className={"flex items-center gap-2 \x62order-b px-3 py-2"}>
          <svg className="size-5 shrink-0 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
          <input className={"h-11 min-w-0 flex-1 bg-transparent text-base \x6futline-none \x70laceholder:\x74ext-muted-foreground"} type="search" inputMode="search" autoComplete="off" autoCapitalize="off" spellCheck="false" aria-label="Ask a question" placeholder="How can we help? e.g. delivery, returns" maxLength={200} {...({ enterkeyhint: "search" } as any)} />
          <button className="rounded-md px-2 py-2 text-sm font-medium text-primary" id="bits-c7" tabIndex={0} data-state="open">Close</button>
        </div>
        <div className={"min-h-0 flex-1 \x73pace-y-4 overflow-y-auto \x6fverscroll-contain p-3"}>
          <div role="group" aria-label="Popular questions">
            <p className="pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Popular questions</p>
            <ul className={"\x73pace-y-2"}>
              <li>
                <a className={"block rounded-md \x62order p-3 \x68over:\x62g-accent"} href="/frequently-asked-questions"><span className="block text-sm font-medium">What are the different types of prescription lenses available?</span>{" "}<span className="mt-1 block text-xs text-muted-foreground">We offer several types of prescription lenses to suit different vision needs: single vision lenses (for one visual distance), bifocal lenses (with two distinct viewing areas for near and far vision),…</span></a>
              </li>
              <li>
                <a className={"block rounded-md \x62order p-3 \x68over:\x62g-accent"} href="/frequently-asked-questions"><span className="block text-sm font-medium">What's the difference between progressive and bifocal lenses?</span>{" "}<span className="mt-1 block text-xs text-muted-foreground">Bifocal lenses have two distinct areas with a visible line separating them - typically the upper portion for distance viewing and the lower portion for near vision. Progressive lenses provide correct…</span></a>
              </li>
              <li>
                <a className={"block rounded-md \x62order p-3 \x68over:\x62g-accent"} href="/frequently-asked-questions"><span className="block text-sm font-medium">How do I understand eyeglass frame measurements?</span>{" "}<span className="mt-1 block text-xs text-muted-foreground">Frame measurements are typically represented by three numbers, such as 52-18-140. The first number (52) represents the lens width in millimeters. The second number (18) indicates the bridge width, or…</span></a>
              </li>
            </ul>
          </div>
          <a className={"flex min-h-11 items-center justify-center rounded-md \x62order px-3 text-sm font-medium text-primary \x68over:\x62g-accent"} href="/help">Open Support &amp; Help</a>
          <section className={"rounded-xl \x62order \x62g-muted/\x340 p-3 text-sm"} aria-label="Contact us">
            <h3 className="mb-2 font-semibold">Still need help? Talk to us</h3>
            <ul className={"\x73pace-y-1"} />
            <a className={"mt-2 flex min-h-11 items-center rounded-md px-2 font-medium text-primary \x68over:\x75nderline"} href="/contact-us">Open the Contact page</a>
          </section>
        </div>
      </div>
    </>
  );
}
