import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/auth.forgot-password.request.css?raw";

export const Route = createFileRoute("/auth_/forgot-password_/request")({
  head: () => ({ meta: [{ title: "Forgot Password — Affordables" }] }),
  staticData: { importedDocument: { html: { "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "limit", "data-sveltekit-preload-data": "hover" } } },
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
        <div className={"relative \x63ontainer flex min-h-screen flex-col items-center justify-center \x6dd:\x67rid lg:max-w-none lg:grid-cols-2 lg:px-0"}>
          <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 absolute top-4 right-20 md:top-8 md:right-20"} data-slot="button" href="/auth">{" "}Login</a>
          <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 size-9 group rounded-full [&\x5fsvg]:\x73ize-[\x31.\x33rem] absolute top-4 right-4 \x62order bg-gray-600 md:top-8 md:right-8 \x64ark:\x62g-gray-400"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto">
            <svg className={"h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-white \x67roup-hover:\x73troke-white \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
            <svg className={"absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
            </svg>
          </button>
          <div className={"relative hidden h-full flex-col \x62g-muted p-10 text-white \x6cg:\x66lex \x64ark:\x62order-r"}>
            <div className="absolute inset-0 bg-cover" style={{ backgroundImage: "url(\"/site-assets/abb1c448fe50fcd9.avif\")" }} />
            <div className="relative z-20 flex items-center text-lg font-medium">
              <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white"} href="/">
                <picture>
                  <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
                  <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
                  <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
                </picture>
              </a>
            </div>
            <div className="relative z-20 mt-auto" />
          </div>
          <div className="flex flex-col justify-center lg:p-8">
            <div className={"mx-auto flex w-full flex-col justify-center \x73pace-y-6 sm:w-[450px]"}>
              <div className={"flex flex-col \x73pace-y-2 text-center"}>
                <h1 className="text-2xl font-semibold tracking-tight">Welcome to Affordables</h1>
                <p className="text-sm text-muted-foreground">Enter your email below to request a password reset link.</p>
              </div>
              <form className={"\x73pace-y-4"} method="POST">
                <div className={"\x73pace-y-2"}>
                  <label className={"text-sm leading-none font-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-4" htmlFor="formsnap-1">Email</label>
                  <input className={"flex h-10 w-full rounded-md \x62order \x62order-input \x62g-background px-3 py-2 text-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 md:text-sm"} type="email" placeholder="you@example.com" autoCapitalize="none" autoComplete="email" autoCorrect="off" required id="formsnap-1" name="email" aria-required="true" pattern="^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$" {...({ enterkeyhint: "send" } as any)} />
                  <div className="text-sm font-medium text-destructive" id="formsnap-5" aria-live="assertive" />
                </div>
                <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 w-full"} data-slot="button" type="submit">{" "}Request password Reset{" "}</button>
              </form>
            </div>
          </div>
        </div>
        <div className="help-chat-launcher fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2 svelte-69p2m9" style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
          <button className={"relative inline-flex min-h-12 items-center gap-2 rounded-full \x62g-primary px-4 py-2 text-sm font-medium text-primary-foreground \x73hadow-lg hover:opacity-90"} aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} type="button" aria-haspopup="menu" aria-label="Help and chat" aria-controls="site-import-popup-1">
            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <path d="M12 17h.01" />
            </svg>
            <span className={"hidden \x73m:\x69nline"}>Help &amp; chat</span>
          </button>
          <div className={"w-64 max-w-[calc(100vw-2rem)] rounded-xl \x62order \x62g-popover p-1 text-popover-foreground \x73hadow-xl"} hidden={openMenu0 === "observed-1" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-1" ? {} : ({ display: "none" })} role="menu" tabIndex={-1} aria-label="Help and chat" data-site-import-observed-popup="" id="site-import-popup-1"> <button className="launcher-row svelte-69p2m9" type="button" role="menuitem"><svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>{" "}<span>Search help and FAQ</span></button> <button className="launcher-row svelte-69p2m9" type="button" role="menuitem"><svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg>{" "}<span>Guide for this page</span></button> </div>
        </div>
        <div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true" />
      </div>
    </>
  );
}
