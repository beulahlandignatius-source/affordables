import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/faq.css?raw";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "" }] }),
  staticData: { importedDocument: { html: { "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: { "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  return (
    <>
      <style>{capturedCSS}</style>
      <div style={{ display: "contents" }}>
        <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
        <div className={"flex min-h-screen items-center justify-center \x62g-linear-to-b \x66rom-gray-50 \x74o-gray-100 px-4"}>
          <div className={"max-w-2xl \x73pace-y-6 text-center"}>
            <h1 className="text-9xl font-bold text-primary">404</h1>
            <h2 className="text-3xl font-semibold text-gray-800">Not found: /faq</h2>
            <p className="text-lg text-gray-600">The page you're looking for doesn't exist or has been moved.</p>
            <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-10 rounded-md px-6 \x68as-[>\x73vg]:\x70x-4 mt-6"} data-slot="button" href="/">{" "}<svg className="mr-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg> Back to Home</a>
          </div>
        </div>
        <div className="help-chat-launcher fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2 svelte-69p2m9" style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
          <button className={"relative inline-flex min-h-12 items-center gap-2 rounded-full \x62g-primary px-4 py-2 text-sm font-medium text-primary-foreground \x73hadow-lg hover:opacity-90"} aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-haspopup="menu" aria-label="Help and chat" aria-controls="site-import-popup-0">
            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <path d="M12 17h.01" />
            </svg>
            <span className={"hidden \x73m:\x69nline"}>Help &amp; chat</span>
          </button>
          <div className={"w-64 max-w-[calc(100vw-2rem)] rounded-xl \x62order \x62g-popover p-1 text-popover-foreground \x73hadow-xl"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-0" ? {} : ({ display: "none" })} role="menu" tabIndex={-1} aria-label="Help and chat" data-site-import-observed-popup="" id="site-import-popup-0">
            <button className="launcher-row svelte-69p2m9" type="button" role="menuitem">
              <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>
              <span>Search help and FAQ</span>
            </button>
          </div>
        </div>
        <div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true" />
      </div>
    </>
  );
}
