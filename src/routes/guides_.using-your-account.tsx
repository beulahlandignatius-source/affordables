import type { MouseEvent as ImportedMouseEvent } from "react";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/guides.using-your-account.css?raw";

export const Route = createFileRoute("/guides_/using-your-account")({
  head: () => ({ meta: [{"title": "Using your account | Guides — AffordablesGH"}, {"name": "description", "content": "Everything a buyer needs: signing in, placing and paying for an order, following it, invoices, your addresses, your wishlist and closing your account."}, {"property": "og:title", "content": "Using your account | Guides — AffordablesGH"}, {"property": "og:description", "content": "Everything a buyer needs: signing in, placing and paying for an order, following it, invoices, your addresses, your wishlist and closing your account."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const { menuOpen, onMenuToggle, onSearch, onHelp, overlay, closeOverlay } = useImportedChrome();
  const [installOpen, setInstallOpen] = useState(false);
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
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <ImportedDialogs overlay={overlay} onClose={closeOverlay} />
      <div style={{ display: "contents" }}>
        <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
        <div className={"flex min-h-screen flex-col bg-white \x64ark:\x62g-stone-950"}>
          <div className={"relative mt-20 -mb-15 \x62g-primary px-4 py-2 text-primary-foreground"} data-website-chrome="">
            <div className={"\x63ontainer mx-auto flex items-center justify-center gap-4 text-center text-sm font-medium sm:text-base"}><svg className={"lucide-icon lucide hidden h-5 w-5 \x73m:\x62lock"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /><path d="M8 6v8" /></svg> <span>5% off everything this season Use code <strong className={"mx-1 \x72ounded \x62g-white/\x320 px-1.5 py-0.5 font-black tracking-wider uppercase"}>TESTPROMO</strong> for
              5% off!</span> <a className={"ml-2 underline \x68over:\x74ext-white/\x380"} href="/promotions">Details</a></div>
            <button className={"absolute top-1/2 right-2 \x2dtranslate-y-1/\x32 rounded-full p-1 \x68over:\x62g-white/\x310"}>
              <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <ImportedHeader menuOpen={menuOpen} onMenuToggle={onMenuToggle} onSearch={onSearch} />
          <main className="grow" data-app-page-main="">
            <div className="mx-auto w-full max-w-6xl px-4 pt-28 pb-8">
              <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground" aria-label="Breadcrumb"><a className="hover:text-foreground" href="/guides">Guides</a> <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg> <span>For everyone</span> <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg> <span className="min-w-0 text-foreground" aria-current="page">Using your account</span></nav>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
                <div className="min-w-0">
                  <ImportedArticleUsingYourAccount />
                  <div className={"mt-10 grid gap-3 \x62order-t pt-6 sm:grid-cols-2"}>
                    <span />
                    <a className={"rounded-xl \x62order p-4 text-right \x68over:\x62order-primary"} href="/guides/mail-setup-on-your-device"><span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">Next<svg className="lucide-icon lucide size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>{" "}<span className="mt-1 block font-medium">Set up your shop e-mail on your device</span></a>
                  </div>
                </div>
                <ImportedAside />
              </div>
            </div>
          </main>
          <ImportedFooter onInstall={() => setInstallOpen(true)} />
        </div>
        <div className="help-chat-launcher fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2 svelte-69p2m9" style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
          <button className={"relative inline-flex min-h-12 items-center gap-2 rounded-full \x62g-primary px-4 py-2 text-sm font-medium text-primary-foreground \x73hadow-lg hover:opacity-90"} aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} type="button" aria-haspopup="menu" aria-label="Help and chat" aria-controls="site-import-popup-1">
            <svg className="lucide-icon lucide size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <path d="M12 17h.01" />
            </svg>
            <span className={"hidden \x73m:\x69nline"}>Help &amp; chat</span>
          </button>
          <div className={"w-64 max-w-[calc(100vw-2rem)] rounded-xl \x62order \x62g-popover p-1 text-popover-foreground \x73hadow-xl"} hidden={openMenu0 === "observed-1" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-1" ? {} : ({ display: "none" })} role="menu" tabIndex={-1} aria-label="Help and chat" data-site-import-observed-popup="" id="site-import-popup-1">
            <button className="launcher-row svelte-69p2m9" type="button" role="menuitem">
              <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
              </svg>
              <span>Chat with us</span>
            </button>
            <button className="launcher-row svelte-69p2m9" type="button" role="menuitem">
              <svg className="lucide-icon lucide lucide-search size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>
              <span>Search help and FAQ</span>
            </button>
          </div>
        </div>
        <div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true">Using your account | Guides</div>
      </div>
    </>
  );
}

function ImportedHeader({ menuOpen, onMenuToggle, onSearch }: Pick<ReturnType<typeof useImportedChrome>, "menuOpen" | "onMenuToggle" | "onSearch">) {
  return (
    <header className={"app-fixed-top fixed top-0 right-0 left-0 z-50 min-h-20 transition-[height] duration-300  \x62g-black/\x330 py-5 text-white \x62ackdrop-blur-xs"} style={menuOpen ? { height: "560px", backgroundColor: "transparent" } : { height: "80px" }} data-import-menu-open={menuOpen ? "true" : undefined} data-website-chrome="" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
      <div className={"\x63ontainer mx-auto flex items-center justify-between px-4"}>
        <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white z-50"} href="/">
          <picture>
            <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
            <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
            <img className="h-10 w-auto" alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
          </picture>
        </a>
        <nav className={"hidden items-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/virtual-try-on">Virtual try-on</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
        <div className={"hidden items-center \x73pace-x-4 \x6dd:\x66lex"}><button onClick={onSearch} className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} type="button" aria-label="Search" title="Search (Ctrl+K)" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg className="lucide-icon lucide lucide-search text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg className="lucide-icon lucide lucide-user text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 relative transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg className="lucide-icon lucide lucide-shopping-cart text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs size-9 group bg-transparent [&\x5fsvg]:\x73ize-[\x31.\x33rem] rounded-full p-2 text-white \x68over:\x62g-white/\x315 transition-colors"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"dark:bg-transparent\",\"dark:hover:bg-white/10\",\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"dark:bg-transparent\",\"dark:hover:bg-white/10\",\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg className={"lucide-icon lucide lucide-sun h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-white \x67roup-hover:\x73troke-white \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":633}}"}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg className={"lucide-icon lucide lucide-moon absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":633}}"}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
        <button className={"z-50 rounded-full p-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 transition-colors"} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={onMenuToggle} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
          <svg className="lucide-icon lucide text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
        </button>
      </div>
    {menuOpen && <ImportedMobileMenu onSearch={onSearch} />}
    </header>
  );
}

function ImportedArticleUsingYourAccount() {
  return (
    <article className="min-w-0">
      <h1 className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl">Using your account</h1>
      <p className="mt-2 text-lg text-muted-foreground">Everything a buyer needs: signing in, placing and paying for an order, following it, invoices, your addresses, your wishlist and closing your account.</p>
      <details className={"mt-6 rounded-xl \x62order \x62g-card p-4 \x6cg:\x68idden \x69n-data-[\x61pp-look]:\x6cg:\x62lock"}>
        <summary className="cursor-pointer text-sm font-medium">Contents</summary>
        <ul className={"mt-3 \x73pace-y-1 text-sm"}>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#create-an-account-or-check-out-as-a-guest">Create an account or check out as a guest</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#checking-out-as-a-guest">Checking out as a guest</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#the-email-already-has-an-account">The email already has an account</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#change-your-email-address">Change your email address</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#if-you-did-not-ask-for-the-change">If you did not ask for the change</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#sign-in-with-a-password-or-a-passkey">Sign in with a password or a passkey</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#adding-a-passkey">Adding a passkey</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#sign-in-with-google">Sign in with Google</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#confirming-an-important-action">Confirming an important action</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#don-t-ask-again-for-30-minutes">Don't ask again for 30 minutes</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#your-pin">Your PIN</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#your-dashboard">Your dashboard</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#my-orders-and-tracking">My orders and tracking</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#the-stages-an-order-goes-through">The stages an order goes through</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#tracking-without-signing-in-guest-orders">Tracking without signing in (guest orders)</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#your-order-number-and-the-order-link">Your order number and the order link</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#reading-your-orders-without-a-connection">Reading your orders without a connection</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#paying-for-an-order">Paying for an order</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#verifying-your-whatsapp-number-at-checkout">Verifying your WhatsApp number at checkout</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#verifying-your-phone-number-to-pay-on-delivery">Verifying your phone number (to pay on delivery)</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#choosing-telegram-optional">Choosing Telegram (optional)</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#your-receipt-on-whatsapp">Your receipt on WhatsApp</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#getting-your-receipt-on-whatsapp-whenever-you-like">Getting your receipt on WhatsApp whenever you like</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#what-the-bot-sends-you">What the bot sends you</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#getting-your-receipt-on-telegram">Getting your receipt on Telegram</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#starting-again">Starting again</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#invoices-and-paying-an-invoice-link">Invoices and paying an invoice link</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#after-you-have-paid">After you have paid</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#saved-addresses-and-wishlist">Saved addresses and wishlist</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#addresses">Addresses</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#wishlist">Wishlist</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#rewards">Rewards</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#notifications-and-push">Notifications and push</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#chat-with-us">Chat with us</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#cookies-and-what-we-count">Cookies and what we count</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#staying-signed-in">Staying signed in</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#app-lock-app-only">App lock (app only)</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#security-in-affordables-lite-the-website-on-your-home-screen">Security in Affordables Lite (the website on your home screen)</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#reviews-and-reporting-a-review">Reviews and reporting a review</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#virtual-try-on">Virtual try-on</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#prescription-orders">Prescription orders</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#deleting-your-account">Deleting your account</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#before-you-delete">Before you delete</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#getting-help">Getting help</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#report-a-problem">Report a problem</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#the-app-and-the-home-screen">The app and the home screen</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#affordables-lite-and-the-store-app">Affordables Lite and the store app</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#the-first-time-you-open-the-app">The first time you open the app</a>
          </li>
          <li>
            <a className="text-muted-foreground hover:text-foreground" href="#the-app-tabs-and-the-me-page">The app tabs and the Me page</a>
          </li>
          <li className="pl-4">
            <a className="text-muted-foreground hover:text-foreground" href="#the-me-page">The Me page</a>
          </li>
        </ul>
      </details>
      <div className="guide-body mt-8 svelte-1w8tbsy">
        <h2 id="create-an-account-or-check-out-as-a-guest">Create an account or check out as a guest</h2>
        <p>You can shop without an account. At checkout, enter your email address and your order goes ahead.</p>
        <h3 id="checking-out-as-a-guest">Checking out as a guest</h3>
        <ul>
          <li>If the email address has no account yet, we create one for you automatically.</li>
          <li>Once your payment is confirmed, we email you a "Set your password" button. It works one time, for 7 days.</li>
          <li>Press it to sign in and choose your own password. We never send you a password by email.</li>
          <li>You do not have to wait for the email: the order confirmation page also has a <strong>Set your password</strong> button that opens the password page straight away.</li>
          <li>If the link expired, use "Forgot password" on the Sign in page.</li>
        </ul>
        <h3 id="the-email-already-has-an-account">The email already has an account</h3>
        <p>Sign in first, then check out. We do not sign anyone in just because they typed an email address. If you forgot the password, use "Forgot password" on the Sign in page.</p>
        <h2 id="change-your-email-address">Change your email address</h2>
        <p>Open Account settings, type the new address, and type your current password in "Current password (only to change your email)". Then press Save Changes.</p>
        <ul>
          <li>We send a link to the NEW address. Your account keeps the old address until you open that link and press "Confirm my new email". The link works one time, for 24 hours.</li>
          <li>We also tell your OLD address, two times: when someone asks for the change and when it is done. Each email has a <strong>This was not me</strong> button.</li>
          <li>After you confirm, every device is signed out. Sign in again with the new address.</li>
        </ul>
        <h3 id="if-you-did-not-ask-for-the-change">If you did not ask for the change</h3>
        <p>Press <strong>This was not me</strong> in the email to your old address, then press the button on the page that opens.</p>
        <ul>
          <li>If the change is still waiting, it stops. Your address stays the same.</li>
          <li>If the change is done, your address goes back to the old one. This works for 72 hours after the change.</li>
          <li>Every device is then signed out and your password stops working. Choose a new password with "Forgot password".</li>
          <li>A button that was already used, or is more than 72 hours old, shows "This link has expired. Contact us." with our phone number and email.</li>
        </ul>
        <h2 id="sign-in-with-a-password-or-a-passkey">Sign in with a password or a passkey</h2>
        <p>Open the Sign in page and use the same page for every kind of account.</p>
        <ul>
          <li><strong>Password:</strong> enter your email and password.</li>
          <li><strong>Passkey:</strong> choose "Sign in with a passkey" and confirm with your phone, computer or security key. A passkey needs no password.</li>
        </ul>
        <h3 id="adding-a-passkey">Adding a passkey</h3>
        <p>Open Account settings, then the <strong>Sign-in options</strong> tab, and choose "Add a passkey". Give it a name so you can recognise it later. You can add more than one.</p>
        <div className="note">
          <p>If a sign-in or a passkey fails, try again. If it keeps failing, use your password.</p>
        </div>
        <h3 id="sign-in-with-google">Sign in with Google</h3>
        <p>If the shop has turned it on, the Sign in page shows <strong>Continue with Google</strong> under the password form. It works on the website and in the installed Lite app. The store app does not show it: use your password or a passkey there.</p>
        <ul>
          <li><strong>New to Affordables:</strong> choose <strong>Continue with Google</strong> and pick your Google account. We make your account for you. Google has already checked your email, so you do not need to check it again. You can choose a password later on the Password tab of Account settings. It does not ask for a current password, because you never had one.</li>
          <li><strong>You already have an account with the same email:</strong> Google is linked to that account and you are signed in. You do not type a password. Your name and email on the account become the ones from your Google account.</li>
          <li><strong>Your email was never checked, or the account was made for you at checkout:</strong> Google is linked, your email counts as checked, and the old password stops working. Every other device is signed out. We do this because someone else could have opened an account with your email before you came. Choose a new password later with "Forgot password" if you want one.</li>
          <li><strong>Google has not checked the email:</strong> we cannot use it. Sign in with your password.</li>
          <li><strong>A staff email:</strong> staff and the Admin sign in with their own password. Google sign-in is for customers only.</li>
        </ul>
        <h4>Link or remove Google later</h4>
        <p>Open Account settings, then the <strong>Sign-in options</strong> tab. It shows your passkeys, your Google account and your password. Under <strong>Sign in with Google</strong>, type your password and choose <strong>Link Google</strong>. Your name and email on the account become the ones from Google; if the email changes, we tell your old address (with the <strong>This was not me</strong> button). To remove Google, choose <strong>Remove Google</strong> and confirm. You cannot remove Google while it is your only way to sign in. Choose a password, or add a passkey, first.</p>
        <h2 id="confirming-an-important-action">Confirming an important action</h2>
        <p>Some actions ask you to confirm that it is you, even when you are already signed in. A box opens with the title <strong>Confirm it is you</strong>. It names the action. Staff and the Admin see it before money and access changes. Customers see it before the account actions that matter most.</p>
        <p>Use one of the ways the box shows:</p>
        <ul>
          <li><strong>Passkey:</strong> choose <strong>Use my passkey</strong> and confirm on your phone or computer. The store app shows this only when the shop has turned passkeys on for the app.</li>
          <li><strong>PIN:</strong> type your 4-digit PIN. For a money action the PIN is enough. For an action about security or access, we also send a code to your email. Type the PIN and the code.</li>
          <li><strong>Email code:</strong> choose <strong>Send code</strong>, open the email and type the 6-digit code. You can ask for a new code after a short wait.</li>
          <li><strong>Password and email code:</strong> if you have no passkey and no PIN, type your password and the code from the email.</li>
        </ul>
        <p>Choose <strong>Can't use these?</strong> to confirm with your password and an email code instead. We send you a short email when you do. Three wrong PINs lock the PIN for a while. The box says when it works again, and you can still use another way.</p>
        <p>The confirmation works for one action, once. You do not need to press the button again: the action goes through after you confirm.</p>
        <h3 id="don-t-ask-again-for-30-minutes">Don't ask again for 30 minutes</h3>
        <p>For money actions the box has a tick box: <strong>Don't ask again for 30 minutes</strong>. It is off until you tick it. If you tick it, money actions on this device go through without asking until the time shown, for example "Not asking again until 14:32". Security and access actions always ask. Choose <strong>Ask me again</strong> in the PIN section of your account to end it sooner. It also ends when you sign out, or when you change your PIN, a passkey or your Google link.</p>
        <h3 id="your-pin">Your PIN</h3>
        <p>A PIN is a 4-digit number you type to confirm money actions. It is not your password. Open Account settings and the <strong>Sign-in options</strong> tab (staff and the Admin: Account, then the Passkeys area). The <strong>PIN</strong> section shows whether you have one.</p>
        <ul>
          <li><strong>Set a PIN:</strong> choose <strong>Set a PIN</strong>, type a 4-digit number twice and confirm it is you. We refuse easy PINs such as 0000, 1234 or a run of the same number.</li>
          <li><strong>Change PIN:</strong> choose <strong>Change PIN</strong>. A passkey, or your password and an email code, confirms it. The old PIN cannot, so a forgotten PIN is not a problem.</li>
          <li><strong>Remove PIN:</strong> choose <strong>Remove PIN</strong> and confirm it is you.</li>
        </ul>
        <p>The section also shows <strong>PIN locked until</strong> a time after too many wrong tries. It updates by itself when something changes, for example when you set the PIN on another device.</p>
        <h2 id="your-dashboard">Your dashboard</h2>
        <p>After you sign in you land on your dashboard. At the top you see one friendly line with your first name. It stays the same all day and, most days, changes tomorrow. From there you reach:</p>
        <ul>
          <li>My orders, with the status of each one</li>
          <li>Your saved addresses</li>
          <li>Your wishlist</li>
          <li>Your notifications</li>
          <li>Rewards, when the shop has points or the friend offer switched on (see below)</li>
          <li>Account settings, where you change your password, manage passkeys and delete your account</li>
        </ul>
        <div className="note">
          <p>In the app: your dashboard is the <strong>Me</strong> tab, and <strong>My orders</strong> is the <strong>Orders</strong> tab. The last section of this guide describes the tabs.</p>
        </div>
        <h2 id="my-orders-and-tracking">My orders and tracking</h2>
        <p>Open My orders (in the app, the <strong>Orders</strong> tab) to see every order you have placed. Open one to see its items, its payment and its progress.</p>
        <p>While you are signed in, My orders, an open order's page and the "Your open orders" list on the Order tracking page change by themselves within a few seconds when we move your order to its next stage. You do not need to reload.</p>
        <h3 id="the-stages-an-order-goes-through">The stages an order goes through</h3>
        <ul>
          <li>Waiting for payment</li>
          <li>Payment being confirmed</li>
          <li>Payment being verified</li>
          <li>Payment confirmed</li>
          <li>Being prepared</li>
          <li>Ready for pickup or Out for delivery</li>
          <li>Completed</li>
        </ul>
        <p>An order can also end in one of these: Part of the payment received, Delivery could not be completed, Refunded, Cancelled, Payment window expired or Payment did not go through. An order you chose to pay by bank transfer or MoMo expires when its invoice runs out before you tell us you paid; any points you used on it come back. If you did pay, reply to our message with your payment details and we will confirm your order.</p>
        <h3 id="tracking-without-signing-in-guest-orders">Tracking without signing in (guest orders)</h3>
        <p>Open the Order tracking page and enter your order number and the email address you ordered with. You see the same stages. The order number starts with AGH- and is in your confirmation, on your payment page and in our WhatsApp messages.</p>
        <div className="note">
          <p>"Payment being verified" means we have your payment and are checking it. It is not the same as "Payment confirmed".</p>
        </div>
        <h3 id="your-order-number-and-the-order-link">Your order number and the order link</h3>
        <p>Every order has a short <strong>order number</strong> such as AGH-7K3M9P: AGH- and six letters or digits (never a zero, the letter O, a one, I or L, so it is easy to read out and type). You see it on your orders, your invoice and receipt, your payment page, your e-mails and in every WhatsApp message we send about the order, always in capitals. Quote it when you contact us.</p>
        <p>Each WhatsApp message about an order ends with a short link, for example <code>…/o/AGH-7K3M9P</code>. Tap it: if you are signed in, your order opens (in the Affordables app if you have it installed, otherwise in the browser); if you are not, you are asked to sign in first and then taken to the same order. The link holds no password or code, so if someone else opens a message you forwarded, they only see a sign-in page or "not found", never your order. Your collection code is never part of the link.</p>
        <h3 id="reading-your-orders-without-a-connection">Reading your orders without a connection</h3>
        <p>In the Affordables app, and in Affordables Lite (the website on your home screen), the app keeps a saved copy of your last 20 orders each time My orders opens while you are online. If you lose your connection, the offline screen shows <strong>View saved orders</strong>. The saved copy shows each order's reference, date, status, items, totals, delivery address and whether it is paid, marked <strong>As of</strong> the time it was saved. You can only read it: nothing can be changed offline.</p>
        <ul>
          <li>The copy holds no phone number and only the last four characters of a payment reference.</li>
          <li>It belongs to your account only. Logging out removes it, and another person signing in on the same phone never sees it.</li>
          <li>A copy older than 7 days is not shown. Open My orders while online to save a fresh one.</li>
          <li>In a browser tab on the website nothing is saved and nothing is shown offline.</li>
        </ul>
        <h2 id="paying-for-an-order">Paying for an order</h2>
        <ul>
          <li><strong>Pay now</strong> by card at checkout.</li>
          <li>For a pickup order you can choose to <strong>pay on pickup</strong> instead. Your order is held for you for a set time.</li>
          <li>For a pickup order you give the <strong>phone number of the person collecting it</strong>. If you are signed in we fill in your own number, and you can change it. You then verify exactly that number on WhatsApp before you place the order. When you collect the order, our staff will ask for this number, so use a phone you have with you.</li>
          <li>Your order uses today's prices. If a price changed after you added an item to your cart (a sale started or ended), checkout says which prices changed before you pay.</li>
          <li>If we stop selling an item that is in your cart, your cart says so and asks you to remove it; checkout cannot go on while it is in the cart.</li>
          <li>If you leave the checkout without paying, your empty cart page shows <strong>Continue your order</strong> with the items you had. Press it to put them back in your cart at today's prices and stock. An item that is sold out or no longer sold is left out and named. The offer goes away when you pay an order or after 30 days.</li>
          <li>If your payment did not go through, or the payment window closed, the order says so in My orders.</li>
          <li>If we need to check a payment on your order, you cannot pay for it again until we finish; we will contact you.</li>
          <li>If the payment page still says your payment is pending, tap <strong>Payment still pending?</strong> at the bottom of the page. It opens Help with that question already typed in, so you see the answers and how to reach us.</li>
        </ul>
        <h3 id="verifying-your-whatsapp-number-at-checkout">Verifying your WhatsApp number at checkout</h3>
        <p>Verifying your WhatsApp number is part of every checkout. Before you can place an order, the review page asks you to verify your WhatsApp number, whether you are signed in or checking out as a guest. Your receipts, invoices and delivery updates come to you on WhatsApp, and we only message people who have messaged us first, so you send us one short message (it is already written for you) and the page turns to <strong>Verified</strong> by itself. On a computer, the page shows the shop's number and the exact text to send from your phone. The button to place the order stays greyed out until your number is verified. If you cannot use WhatsApp, press the <strong>Call us</strong> link under the verify box and we will verify your number. If you change the phone number at checkout, you verify the new one.</p>
        <p>If the WhatsApp check is temporarily down, the review page tells you so (“The WhatsApp check is temporarily down. You can still place your order; we will check your number as soon as it is back.”). You are not stopped: you can place your order as usual. If you still want to verify, press <strong>Get my code</strong>; because WhatsApp is slow to answer at those times, that code stays valid for a whole day. We check your number as soon as WhatsApp is back, and our team may call you before a pay-on-delivery order goes out.</p>
        <h3 id="verifying-your-phone-number-to-pay-on-delivery">Verifying your phone number (to pay on delivery)</h3>
        <p>“Pay nothing now” (pay on delivery) is offered only when your phone number is verified. At checkout, the page tells you when your number is the reason it is missing, and shows a <strong>Verify with WhatsApp</strong> button. You can also verify any time in Account settings, under your phone number. If we cannot check phones at the moment (WhatsApp is down or switched off), “Pay nothing now” is still offered: the page tells you we will confirm your phone number before delivery, and your order leaves for delivery once that is done.</p>
        <ol>
          <li>Make sure the phone number on your profile is the one you use on WhatsApp. If it is empty, the page says “Add your phone number first.”</li>
          <li>Press <strong>Verify with WhatsApp</strong>. You see a six-digit code and the shop’s WhatsApp number. On a phone, press <strong>Open WhatsApp</strong> and send the message that is already written for you. On a computer, the page also shows a QR code: scan it with your phone camera and WhatsApp opens with the message ready.</li>
          <li>Wait a few seconds. The page turns to <strong>Verified</strong> by itself, and at checkout “Pay nothing now” appears without reloading.</li>
        </ol>
        <p>The code works for 10 minutes. If it runs out the page says “The code expired. Try again.” and you can ask for a new one (up to five an hour). If we could not confirm the message automatically, the page shows the shop’s phone number: call us and we will verify your number. If you change the phone number on your profile, you verify the new one again: after you press <strong>Save Changes</strong> the block stops saying <strong>Verified</strong> and offers a new code. If you placed an order while the WhatsApp check was down, the page of that order shows the same verify box until the check is done. When verifying by WhatsApp is switched off, the page asks you to call us instead.</p>
        <h3 id="choosing-telegram-optional">Choosing Telegram (optional)</h3>
        <p>When the shop has switched Telegram on, you can get your order messages there instead of on WhatsApp, or have it as a backup. WhatsApp stays the usual way and nothing changes for you unless you choose Telegram. Under <strong>Account settings</strong>, on the <strong>Profile</strong> tab, a <strong>How we message you</strong> box then appears. It says: “Pick where we message you. E-mail always stays on.” and “Telegram is optional. If your chosen app is unavailable we use the other one, then e-mail.”</p>
        <ol>
          <li>Under <strong>How we message you</strong>, pick <strong>Telegram</strong>. Until Telegram is connected the page says “Connect Telegram to finish. Until then we keep using WhatsApp.” and only then shows <strong>Connect Telegram</strong>. While <strong>WhatsApp</strong> is picked there is no <strong>Connect Telegram</strong> button. Pick <strong>WhatsApp</strong> again and the connect step goes away, nothing changes.</li>
          <li>Press <strong>Connect Telegram</strong>. The page shows <strong>Open Telegram</strong> (and a <strong>Copy link</strong> button if the link does not open on your computer).</li>
          <li>In Telegram, press <strong>Start</strong>. You do not need to come back and refresh: the page turns to <strong>Telegram connected</strong> by itself, and Telegram is now the one we message first. This works even if you closed the page after pressing Connect Telegram. If you are already connected, picking <strong>Telegram</strong> or <strong>WhatsApp</strong> saves at once, and <strong>Disconnect</strong> stops Telegram completely (we go back to WhatsApp).</li>
        </ol>
        <p>If neither WhatsApp nor Telegram can deliver a message for a little while, we send it to you by e-mail instead, so you are never left without the news about your order. The link works for a short time. If it runs out, the page says “This link has expired.” and <strong>Get a new link</strong> gives you another. If you block the bot or delete the chat, the page says “Telegram stopped receiving messages. Press Start again.” and you press <strong>Start</strong> on a fresh link.</p>
        <p>At checkout, and under your phone number in Account settings, the phone check then has two tabs, <strong>WhatsApp</strong> and <strong>Telegram</strong>. On the Telegram tab, connect Telegram, then in Telegram tap <strong>Share my phone number</strong>. Telegram sends us your own number, we compare it with the one being verified, and the page turns to <strong>Verified</strong> by itself. If the number on your Telegram is not the number on your account, the bot says so (without showing either number) and the Telegram tab stays open with the reason: change your account number, use the Telegram account that has that number, or verify on WhatsApp instead. If you only want to use WhatsApp, ignore the Telegram tab.</p>
        <h3 id="your-receipt-on-whatsapp">Your receipt on WhatsApp</h3>
        <p>Once you have verified your number, we send you short messages on WhatsApp about your order: one when we receive your order, one when we receive your payment (with the link to your receipt in the same message), and one when your order is ready for pickup, out for delivery or delivered. We only message the number you used to contact us, and we never send offers on WhatsApp. If WhatsApp is slow or you have not messaged us, nothing is lost: the receipt also comes to you by e-mail. If you signed in, the link opens your receipt page after you sign in. If you checked out as a guest, the link opens your receipt directly and stays valid for two weeks; after that the page says “This link has expired. Open the order in your account or ask us to resend it.” and you can ask us for a new link. Night-time updates from our staff (such as “ready for pickup”) wait until the morning.</p>
        <h3 id="getting-your-receipt-on-whatsapp-whenever-you-like">Getting your receipt on WhatsApp whenever you like</h3>
        <p>Your invoice page, the payment page and the printed invoice all offer <strong>Get your receipt on WhatsApp</strong>. On a phone, press the green button: WhatsApp opens with a short message already written for you (it says “Receipt” and your order number). Just press Send. On a computer the page also shows a QR code: scan it with your phone camera and send the same message. We reply on WhatsApp with your receipt link (while an order is not paid yet, you get the invoice and the link to pay instead, because a receipt only exists once an order is paid in full). Send it from the phone number you gave us for the order; a message from any other number gets no reply, so nobody else can ask for your receipt. If you ask again within a few minutes we answer only once. If you never press the button, nothing changes for you, and the button is not shown at all while WhatsApp is switched off.</p>
        <h3 id="what-the-bot-sends-you">What the bot sends you</h3>
        <p>On Telegram our messages are short and carry buttons instead of long web addresses: <strong>Pay now</strong> (while an order is not paid), <strong>View receipt</strong> and <strong>View order</strong>. Press a button to open that page. A collection code for pickup is written in the message itself, never behind a button, so keep it to yourself. WhatsApp messages still show the links in the text.</p>
        <h3 id="getting-your-receipt-on-telegram">Getting your receipt on Telegram</h3>
        <p>If the shop has switched Telegram on, the same pages also offer <strong>Get your receipt on Telegram</strong>. On a phone, press the button: Telegram opens our bot with your order number already filled in, and you press <strong>Start</strong>. On a computer, scan the QR code with your phone camera. If your Telegram is connected to your account, the bot sends your receipt (while an order is not paid yet, you get the invoice and the link to pay instead). If it is not connected, the bot only asks you to connect it from your account, and it never tells anyone whether an order exists. Telegram is an extra way to reach you, not a replacement: WhatsApp and e-mail work as before, and nothing is shown to you about Telegram while the shop has it switched off. Once an order is paid, the confirmation page shows only the card you still need: if you chose Telegram and it is connected there is no WhatsApp card and the Telegram card says your receipt and order updates come to your Telegram; if you chose WhatsApp and your phone number is verified there is no Telegram card. The "What happens next" box also names where we will message you (Telegram or WhatsApp, and e-mail). When a pickup order asks for a phone number, the note says it must be on WhatsApp, or on WhatsApp or Telegram while the shop has Telegram on. If your phone number is already verified, the review step only shows "Your phone number … is verified."</p>
        <h3 id="starting-again">Starting again</h3>
        <p>Open the order in My orders and use Reorder. We check that the items are still in stock before we add them to your cart, and then you can check out again.</p>
        <div className="note">
          <p>If you were charged but the order total does not match what you were told, you do not need to pay again. Our team checks it and contacts you.</p>
        </div>
        <h2 id="invoices-and-paying-an-invoice-link">Invoices and paying an invoice link</h2>
        <p>Sometimes our team sends you an invoice link instead of a checkout. Open the link to see the items, the amount and the payment reference.</p>
        <h3 id="after-you-have-paid">After you have paid</h3>
        <ul>
          <li>Choose "I have paid" once you have sent the money.</li>
          <li>The invoice then says <strong>Payment being verified</strong>. You do not need to pay again while it says this.</li>
          <li>Our team confirms the money. Only then does the invoice say <strong>Payment Complete</strong>.</li>
        </ul>
        <div className="note">
          <p>"I have paid" tells us you think you have paid. It does not confirm the payment by itself.</p>
        </div>
        <h2 id="saved-addresses-and-wishlist">Saved addresses and wishlist</h2>
        <h3 id="addresses">Addresses</h3>
        <p>Open Manage Addresses to add, change or remove your delivery addresses. Your saved addresses are offered at checkout.</p>
        <h3 id="wishlist">Wishlist</h3>
        <p>Save a product you like for later. The wishlist page keeps the products you saved until you remove them. A product the shop no longer sells cannot be added. When you add a product to your cart, it leaves your wishlist.</p>
        <h2 id="rewards">Rewards</h2>
        <p>The Rewards page shows when the shop has points or the friend offer switched on, or when you still have points. If both are off and you have no points, you do not see the tab, the card on your dashboard or the Rewards row in the app.</p>
        <ul>
          <li>
            <p><strong>Points you can use:</strong> the points you can spend at checkout now. If the shop pauses points, the page says "Earning new points is paused." You can still use the points you have, with the same rules, and they still expire on their date.</p>
          </li>
          <li>
            <p><strong>Where you earn more:</strong> each order earns points for the products (never tax or delivery), times your tier, times the rate of the place you order from: the website, the installed app on your phone, the store app, an invoice from our team, a sale in the shop or an order from a chat. The page and the product page say, for example, "You earn 2x points in the app" when the place you are in earns more than the normal rate. The product page shows "Earn at least N points with this order".</p>
          </li>
          <li>
            <p><strong>Points on the way:</strong> points from an order that is not yet completed. They become points you can use when the order is completed.</p>
          </li>
          <li>
            <p><strong>Expiry:</strong> the page says when your next points expire. Use them before that date.</p>
          </li>
          <li>
            <p><strong>Your tier:</strong> the ladder shows your tier, what each tier earns and how much more you must spend to reach the next one.</p>
          </li>
          <li>
            <p><strong>Your badges:</strong> a badge is a small emblem. You hold the badge of every tier you reached (Bronze, Silver, Gold). You also earn badges by shopping: First order, Fifth order, Tenth order, First review, Shared a friend, Silver reached, Gold reached and One year with us. A badge you have not earned yet shows faint, so you can see what is left. Only the shop gives a badge; you cannot ask for one. A new badge sends a notice to your bell. In the app, your tier badge also shows at the top of the Me page.</p>
          </li>
          <li>
            <p><strong>Points history:</strong> every change to your points, newest first, with a plus or minus sign.</p>
          </li>
          <li>
            <p><strong>Invite a friend:</strong> your link and the rule in plain words. Your friend's completed orders placed in the first days after they sign up are added up; when they reach the amount in the rule, you both get your points. Items your friend returns before that do not count. On the website the button copies the link. In the app the button opens your phone's share sheet. The list below shows each friend's first name and one word: Signed up, Rewarded, No reward or Being checked.</p>
          </li>
          <li>
            <p><strong>Notices about your points:</strong> when a friend's orders earn you the friend reward, and when some of your points are about to expire, we tell you in your bell and by e-mail, and by WhatsApp or Telegram if you use one of them. Each of these notices says points only, and each one is sent once. They stop when the shop switches points or the friend offer off. A change of tier or a new badge goes to your bell only.</p>
          </li>
        </ul>
        <p>The numbers change on their own when your points change. If the page says the connection is lost, it reconnects by itself and reads your points again.</p>
        <h2 id="notifications-and-push">Notifications and push</h2>
        <p>The Notifications page lists the messages we have sent you about your account. In your notification preferences you choose what you hear about, for example order progress and offers.</p>
        <p><strong>Collecting a pickup you already paid for.</strong> When an order you paid for ahead is ready for pickup, we send you a 6-digit collection code on WhatsApp and by e-mail, and your order page shows it in a card called "Collection code". Next to the digits the card shows a <strong>QR code</strong> with the same code: show the digits or let the shop scan the QR from your phone. Show it at the counter; the shop types it in (or scans it) before handing your order over. Keep it to yourself: anyone who has it can collect your order. If you lose it, the shop can still hand the order over after checking who you are. An order you pay for in the shop, and a delivery, have no code.</p>
        <p>We tell you, in your notifications (and by push if you allow it), when your order is ready for pickup, is out for delivery or has been delivered. We also tell you if your order is cancelled by us, is refunded, or could not be delivered; for a cancelled or refunded order you also get an email. Your notifications also show when we confirm your payment and when you collect your order at the shop. We do not send a message when your order is being prepared or when you cancel it yourself (you get an email for that). Your order pages always show the latest stage.</p>
        <p>Push notifications are a permission your phone or browser asks you for. Allow them if you want an alert when an order moves on.</p>
        <p>On the website, press <strong>Turn on browser notifications</strong> in your notification preferences and allow them when your browser asks; the alert then reaches you even when the site is closed. In the Affordables app the button is <strong>Turn on notifications</strong> and the phone asks. If you said no by mistake, open your phone's or browser's settings for Affordables and allow notifications there. Signing out of the app stops alerts to that phone. Until push is switched on for the shop, the card says notifications are not available yet; your in-app notifications and emails keep working.</p>
        <p>In the store app you may, once in a while after a good delivery, see your phone's own star-rating sheet; you can ignore it. If a newer version of the app exists, a small banner on the app's screen says so and links to the store; <strong>Later</strong> hides it.</p>
        <h2 id="chat-with-us">Chat with us</h2>
        <p>When the shop's chat is on, you can write to the shop from any page of the website.</p>
        <ul>
          <li><strong>On the website</strong> one round <strong>Help &amp; chat</strong> button sits at the bottom right. Press it and choose <strong>Chat with us</strong>. The row is not shown while the chat is off or on the payment step of the checkout. A small red dot on the button means the shop answered while the chat was closed.</li>
          <li><strong>In the app</strong> (the installed web app or the store app) open <strong>Me</strong>, then <strong>Chat with us</strong>. The chat fills the screen.</li>
          <li>The first time, the chat may ask for your name, phone number or e-mail so we can answer you. You can press <strong>Skip</strong>. An e-mail address from a throw-away service is not accepted.</li>
          <li>Write your message and press <strong>Enter</strong> or <strong>Send</strong>. You can add one picture (JPG, PNG or WebP, up to 5 MB) with the picture button.</li>
          <li>One tick under your message means it was sent. Two ticks mean we opened it. "We are typing…" shows while we write back. Our answer appears at once, without a reload.</li>
          <li>If nobody is on (the chat says <strong>We are away</strong>), you can still leave a message. The chat tells you when we are back, for example "We're back tomorrow at 08:00" (shop time, whatever your own clock says). We answer then, and the answer waits for you in the same chat.</li>
          <li>If you close the chat before we answer, we tell you once when we do (at most once every 30 minutes). By e-mail if you gave an address in the chat form: it holds the first words of our answer and a link that opens your chat. The link works once and ends after 24 hours. By Telegram if you are signed in and linked Telegram. By WhatsApp only if you wrote to the shop on WhatsApp in the last 30 days. We never message a number on WhatsApp that has not written to us.</li>
          <li>If the connection to the live service drops, the chat says <strong>Connection lost, reconnecting…</strong> and catches up by itself.</li>
          <li>If you are signed in, the chat is linked to your account and shows the same messages on every phone and computer. As a guest, the chat is remembered on this browser for 30 days with one small cookie that the chat needs to work (<code>webchat_token</code>). It is set only when you open the chat.</li>
        </ul>
        <h2 id="cookies-and-what-we-count">Cookies and what we count</h2>
        <p>When you visit the website, or the website installed on your phone's home screen, a small <strong>cookie card</strong> may ask about optional cookies. It shows only when the shop uses a tool that needs your choice.</p>
        <ul>
          <li><strong>Accept all</strong>: allows both groups below. We remember this until you change it.</li>
          <li><strong>Reject all</strong>: allows neither. The card asks again after about a month.</li>
          <li><strong>Customise</strong>: you choose each group. The card asks again after about three months.<ul><li><strong>Analytics</strong> lets us see, with Microsoft Clarity, how people use the pages, so we can make them easier. What you type in forms is hidden.</li><li><strong>Marketing</strong> lets us measure our adverts with the Meta Pixel (Facebook and Instagram).</li></ul></li>
        </ul>
        <p>Cookies that the shop needs to work (your cart, your sign-in) are always on. We never send your name, e-mail, phone number or address to these tools. They are never used on your account security pages, on your order links or on the payment step. The Affordables store app does not use them at all.</p>
        <p>To change your mind, press <strong>Cookie settings</strong> at the bottom of the website, or in the <strong>Me</strong> list in the app. You can accept or reject at any time.</p>
        <p>Separately, the shop keeps <strong>anonymous counts</strong> for itself: how often a product page is opened, how long it stays open, how often a product is added to a cart, and what people search for. These counts have no name, no account and no IP address, so they need no choice from you. If you leave the checkout without paying, we keep the items of that checkout for a short time so we can show <strong>Continue your order</strong>; we use them for nothing else.</p>
        <h2 id="staying-signed-in">Staying signed in</h2>
        <ul>
          <li>On the website, tick <strong>Remember me for 30 days</strong> on the sign-in page and you stay signed in for 30 days, even if you close the browser. Without the tick we sign you out after about 30 minutes of doing nothing.</li>
          <li>In the Affordables app, and in the website installed on your phone's home screen, you stay signed in for 30 days without ticking anything.</li>
          <li>Each time you come back, the 30 days start again. Log out any time from your account menu; on a shared computer, do not tick the box.</li>
        </ul>
        <h2 id="app-lock-app-only">App lock (app only)</h2>
        <p>In the Affordables app you can turn on app lock in Account settings. It asks for Face ID, Touch ID, your fingerprint or your phone passcode:</p>
        <ul>
          <li>when you open the app, and</li>
          <li>when you come back to it after 5 minutes away.</li>
        </ul>
        <p>App lock only hides the screen on a shared phone. It is not a sign-in: you stay signed in (for 30 days, as above), and the choice is kept on that device only.</p>
        <h3 id="security-in-affordables-lite-the-website-on-your-home-screen">Security in Affordables Lite (the website on your home screen)</h3>
        <p>If you have a passkey (see Passkeys above) and you open Affordables Lite on your phone, <strong>Me</strong> shows a <strong>Security</strong> row, <strong>Lock with your fingerprint or face</strong>. Turn it on and Lite asks for your passkey when you open it and when you come back after 5 minutes away. A cover hides the page until the check passes. If it does not pass, tap <strong>Try again</strong>, or <strong>Sign in another way</strong> to sign out. Turning the lock on or off also asks for your passkey. The row is not shown in the store app (it has its own app lock above), on the website in a browser, or if you have no passkey.</p>
        <h2 id="reviews-and-reporting-a-review">Reviews and reporting a review</h2>
        <p>Product pages show the reviews other customers wrote. If a review breaks our rules, report it:</p>
        <ul>
          <li>Choose Report on the review.</li>
          <li>Pick the reason that fits.</li>
          <li>Add a note of up to 500 characters if it helps us understand the problem.</li>
        </ul>
        <p>Our team reads every report and decides what to do with the review.</p>
        <h2 id="virtual-try-on">Virtual try-on</h2>
        <p>Open Virtual Try-On to see how a product could look on you. Use your camera to take a photo, or upload a photo you already have. The photo is used for the try-on on the page.</p>
        <p>A photo must be a JPEG, PNG, WebP or HEIC picture of 15 MB or less. If it is not, the page tells you in one sentence and you can choose another photo. The photo stays on your phone or computer.</p>
        <p>On a product that has a try-on picture, press <strong>Try on</strong> (below Add to Cart). The try-on page opens with that frame already chosen. The Virtual try-on link is also in the main menu, on a computer and on a phone, while the try-on page is switched on.</p>
        <h2 id="prescription-orders">Prescription orders</h2>
        <p>Some frames, sunglasses and lens-only products can have prescription lenses fitted. On the page of such a product, tick <strong>Fit prescription lenses</strong> before you add it to your cart. At checkout, the review step then shows <strong>I have a prescription for this order</strong>, already ticked. The option is shown only when your cart holds a product that accepts prescription lenses; for any other cart it is not there.</p>
        <p>A prescription order is submitted on the site, but the prescription itself is handled on WhatsApp. Nothing is paid at this step. After you submit the order, the confirmation page shows an <strong>Open WhatsApp</strong> button. Nothing opens by itself: press the button when you are ready, and WhatsApp opens with a message that already names your order and your product. Our sales rep checks your prescription with you in the chat, and then we send you an invoice to pay. The order is held for 21 days.</p>
        <h2 id="deleting-your-account">Deleting your account</h2>
        <p>You can delete your account from Account settings. If you have not verified your email or do not have a password yet, use the Delete account page, and we email you a link to confirm.</p>
        <h3 id="before-you-delete">Before you delete</h3>
        <ul>
          <li>An order that is still being paid, prepared or delivered blocks deletion. Finish it or cancel it first, or contact us.</li>
          <li>Your name, email address and phone number are removed from your account. Your addresses, wishlist and notifications are deleted.</li>
          <li>Reviews you wrote stay on the site and show as written by a former customer.</li>
        </ul>
        <h2 id="getting-help">Getting help</h2>
        <p>Help answers a question in your own words. On the website tap the round <strong>Help &amp; chat</strong> button at the bottom right of the page, then <strong>Search help and FAQ</strong>. In the app and in the installed web app there is no floating button: tap the <strong>?</strong> at the top of the screen, or the <strong>Help</strong> row on the Me page.</p>
        <p>Type a few words, for example "delivery" or "returns". Help shows matching answers from the Frequently asked questions, the shop pages that cover it, and short pieces of the guides you are allowed to read, each with a link to the right place. With nothing typed it shows the questions people ask most. Under the answers there is always a contact box with our email, our phone number and, when we have set one up, a WhatsApp link. If Help cannot load answers, the contact box is still there.</p>
        <p><strong>A guide for the page you are on.</strong> Most pages have a <strong>Guide for this page</strong> row in the <strong>Help &amp; chat</strong> menu. In the app and in the installed web app it is the open-book icon in the bar at the top of the screen. Tap it and the part of this guide that explains the page opens over the page, as a panel on a computer and as a sheet that rises from the bottom on a phone. The page underneath stays as it was, so anything you typed is still there when you close the panel. Close it with the <strong>×</strong> button, the Escape key or the Back button of your phone or browser. The <strong>?</strong> does not show on a page with no guide, or when you may not read that guide. A link to the full guide opens it as a normal page.</p>
        <p>For more room, open <strong>Support &amp; Help</strong> from the link in the Help box or from the footer of the website. It has a search box, guides grouped by topic, the questions people ask most and our contact details on one page.</p>
        <h2 id="report-a-problem">Report a problem</h2>
        <p>If something does not work, you can tell us. Open <strong>Report a problem</strong> (in the menu of the website, or in the <strong>Me</strong> page of the app). Write what happened. You may also add a picture of the page and a voice note of up to 2 minutes. Both are optional.</p>
        <ul>
          <li><strong>The picture.</strong> Tap <strong>Take a picture of this page</strong>. Your browser asks you first, and nothing is taken until you say yes. If your phone cannot do this, choose a picture from your phone instead.</li>
          <li><strong>The voice note.</strong> Tap <strong>Record a voice note</strong> and <strong>Stop</strong> when you finish. If your phone cannot record in the page, choose a sound file instead. A voice note longer than 2 minutes is refused.</li>
          <li><strong>What we add by ourselves.</strong> The page address, your phone or browser, the app version, the time and the last few errors you hit (as codes only, with no personal details).</li>
        </ul>
        <p>The item is hidden on the payment pages, so a payment is never interrupted. Under the form you see your earlier reports with their status (New, Looking into it, Fixed, Not a problem) and our reply. You also get a notice in your bell each time the status changes. Only you and the shop team can open your picture and voice note.</p>
        <h2 id="the-app-and-the-home-screen">The app and the home screen</h2>
        <p>After you come back to the site on a second day, or after you add something to your cart or place an order, a small card may offer to put Affordables on your phone or computer:</p>
        <ul>
          <li><strong>On Android or a computer (Chrome, Edge, Samsung Internet):</strong> press <strong>Install</strong> and confirm in the window your browser opens.</li>
          <li><strong>On an iPhone or iPad (Safari):</strong> tap <strong>⋯</strong> in Safari (or the <strong>Share</strong> icon, depending on your iOS version), then <strong>Share</strong>, then <strong>Add to Home Screen</strong>. If you do not see it, tap <strong>View More</strong> in the share sheet.</li>
          <li><strong>If pressing Install does nothing, or you have just removed the app:</strong> the card stays open and shows the steps for your browser (in Chrome on Android: the menu ⋮, then <strong>Install app</strong> or <strong>Add to Home screen</strong>). If you just removed the app, reload the page and try again.</li>
          <li><strong>When our app is in the App Store or on Google Play:</strong> the card reads “Get the Affordables app” and its first button opens the store. You can still add the website to your home screen instead.</li>
        </ul>
        <p><strong>Not now</strong> hides the card for a week, then longer each time (up to three months). If you press <strong>Cancel</strong> in your browser’s own install window, the card stays away for the rest of that day and may come back the next day. After the card has appeared it stays quiet for a week, even if you ignore it. <strong>Don’t ask again</strong> hides it for good in that browser. The card never appears while you sign in, in your cart, at checkout or while you pay, and never inside the app.</p>
        <p>If you change your mind later, you can ask for the card yourself: choose <strong>Install the app</strong> (or <strong>Get the app</strong>) in the menu on your phone, from the download icon in the top bar when you are signed in, in your account page’s menu, or from the link at the bottom of the page. These choices only show where your browser can install the website, and never inside the app.</p>
        <h3 id="affordables-lite-and-the-store-app">Affordables Lite and the store app</h3>
        <p>The website added to your home screen is called <strong>Affordables Lite</strong>, with a white icon. The store app is called <strong>Affordables</strong> and keeps the navy icon, so you can tell them apart. Lite is the website opened full screen from your home screen; it is smaller: its lock asks for a passkey, while the full app uses your phone's own fingerprint or face check. Once the app is in the App Store or on Google Play, Lite shows <strong>Get the full app</strong> in <strong>Me</strong>, and now and then a small card that says you can remove Lite afterwards. On Android the card stays away once the app is installed.</p>
        <p>If the app ever says “Update Affordables”, your version is too old: press the store button on that screen (or open your app store) and install the latest version.</p>
        <h2 id="the-first-time-you-open-the-app">The first time you open the app</h2>
        <p>The first time you open the Affordables store app, a single welcome screen says what the app is for: shop smarter, pay your way (it names the ways the shop offers right now, such as MoMo or cash on delivery) and track every order, with a note that we will keep you posted about your orders and deliveries. Press <strong>Start shopping</strong> to go to the shop, or <strong>Skip</strong> in the corner. You see this screen only once. It follows the theme you chose in <strong>Me</strong> (Auto, by the clock, if you have not chosen). If you open the app from a link (a product page or a notification), it skips the welcome and goes straight to that page.</p>
        <p>Every time you open the app (and the website added to your home screen), a short navy opening plays first: the “a” of our logo settles into the top bar while the screen lifts. If your phone is set to reduce motion, it simply fades.</p>
        <h2 id="the-app-tabs-and-the-me-page">The app tabs and the Me page</h2>
        <p>Inside the Affordables app (and on the website once you have added it to your phone’s home screen), the page has a top bar and a bar of five tabs along the bottom instead of the website’s menu and footer. On a computer, or in a normal phone browser tab, you still see the website as before.</p>
        <ul>
          <li><strong>Home</strong>: the front page. <strong>Shop</strong>: the store. <strong>Cart</strong>: your cart, with the number of items on it. <strong>Orders</strong>: your orders. <strong>Me</strong>: your account.</li>
          <li>The tab you are on has a gold background and a bold name. Tap the tab you are already on to scroll back to the top.</li>
          <li>The top bar shows the logo on Home and the page name everywhere else. Below a tab’s first page it also shows a back arrow. On the right are <strong>Search</strong> and <strong>Help</strong>.</li>
          <li><strong>Search</strong> opens a full-screen search. Type a few letters to find products first, then pages, answers to common questions and help guides. Tap a result to open it, or <strong>Cancel</strong> to go back. On a computer, press Cmd+K (Ctrl+K on Windows), or "/" outside a text box, or use the magnifier in the website header.</li>
          <li>The tab bar steps aside while you sign in, check out or pay an invoice, and while the keyboard is open, so nothing gets in the way.</li>
          <li><strong>If you are not signed in</strong>, tapping Orders or Me opens the sign-in page. After you sign in you come straight back to the tab you tapped.</li>
        </ul>
        <h3 id="the-me-page">The Me page</h3>
        <p>Me shows who you are signed in as, then the things the tabs do not cover: Account settings, Addresses, Wishlist and Notifications, and a <strong>Help and legal</strong> list (contact us, questions and answers, order tracking, returns, warranty, terms, privacy and about us). Under <strong>Appearance</strong> you can choose <em>Light</em>, <em>Dark</em>, <em>Auto</em> or <em>Match phone</em>. <em>Auto</em> is the default: light from 7:00 in the morning to 7:00 in the evening and dark at night, by your phone's clock. <em>Match phone</em> follows your phone's own light or dark setting. The website has the same four choices under the sun/moon button at the top of the page (there <em>Match phone</em> is called <em>Match device</em>). <strong>Log out</strong> is the last row. <strong>Cookie settings</strong> (in the same Help and legal list, and in the website footer) lets you accept or reject the optional cookies and change your mind at any time.</p>
      </div>
    </article>
  );
}

function ImportedAside() {
  return (
    <aside className={"hidden \x6cg:\x62lock \x69n-data-[\x61pp-look]:\x6cg:\x68idden"}>
      <nav className="sticky top-28 text-sm" aria-label="On this page">
        <p className="mb-2 font-semibold">On this page</p>
        <ul className={"\x73pace-y-1 \x62order-l"}>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#create-an-account-or-check-out-as-a-guest">Create an account or check out as a guest</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#checking-out-as-a-guest">Checking out as a guest</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#the-email-already-has-an-account">The email already has an account</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#change-your-email-address">Change your email address</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#if-you-did-not-ask-for-the-change">If you did not ask for the change</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#sign-in-with-a-password-or-a-passkey">Sign in with a password or a passkey</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#adding-a-passkey">Adding a passkey</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#sign-in-with-google">Sign in with Google</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#confirming-an-important-action">Confirming an important action</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#don-t-ask-again-for-30-minutes">Don't ask again for 30 minutes</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#your-pin">Your PIN</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#your-dashboard">Your dashboard</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#my-orders-and-tracking">My orders and tracking</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#the-stages-an-order-goes-through">The stages an order goes through</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#tracking-without-signing-in-guest-orders">Tracking without signing in (guest orders)</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#your-order-number-and-the-order-link">Your order number and the order link</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#reading-your-orders-without-a-connection">Reading your orders without a connection</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#paying-for-an-order">Paying for an order</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#verifying-your-whatsapp-number-at-checkout">Verifying your WhatsApp number at checkout</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#verifying-your-phone-number-to-pay-on-delivery">Verifying your phone number (to pay on delivery)</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#choosing-telegram-optional">Choosing Telegram (optional)</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#your-receipt-on-whatsapp">Your receipt on WhatsApp</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#getting-your-receipt-on-whatsapp-whenever-you-like">Getting your receipt on WhatsApp whenever you like</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#what-the-bot-sends-you">What the bot sends you</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#getting-your-receipt-on-telegram">Getting your receipt on Telegram</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#starting-again">Starting again</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#invoices-and-paying-an-invoice-link">Invoices and paying an invoice link</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#after-you-have-paid">After you have paid</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#saved-addresses-and-wishlist">Saved addresses and wishlist</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#addresses">Addresses</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#wishlist">Wishlist</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#rewards">Rewards</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#notifications-and-push">Notifications and push</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#chat-with-us">Chat with us</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#cookies-and-what-we-count">Cookies and what we count</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#staying-signed-in">Staying signed in</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#app-lock-app-only">App lock (app only)</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#security-in-affordables-lite-the-website-on-your-home-screen">Security in Affordables Lite (the website on your home screen)</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#reviews-and-reporting-a-review">Reviews and reporting a review</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#virtual-try-on">Virtual try-on</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#prescription-orders">Prescription orders</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#deleting-your-account">Deleting your account</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#before-you-delete">Before you delete</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#getting-help">Getting help</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#report-a-problem">Report a problem</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#the-app-and-the-home-screen">The app and the home screen</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#affordables-lite-and-the-store-app">Affordables Lite and the store app</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#the-first-time-you-open-the-app">The first time you open the app</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-3" href="#the-app-tabs-and-the-me-page">The app tabs and the Me page</a>
          </li>
          <li>
            <a className="block py-0.5 text-muted-foreground hover:text-foreground pl-6" href="#the-me-page">The Me page</a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

function ImportedFooter({ onInstall }: { onInstall: () => void }) {
  return (
    <footer className={"\x62g-primary text-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"} data-website-chrome="">
      <div className={"\x63ontainer mx-auto px-4 py-12"}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className={"\x73pace-y-4"}>
            <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white"} href="/">
              <picture>
                <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
                <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
                <img className="h-10 w-auto" src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
              </picture>
            </a>
            <p className="mt-4 text-sm text-gray-400">Premium eyewear for every style. Quality lenses, fashionable frames, and expert prescriptions.</p>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Shop</h3>
            <ul className={"\x73pace-y-2"}>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/store">All Products</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/store?category=frames">Frames</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/store?category=lenses">Lenses</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/prescriptions">Prescriptions</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/store?category=accessories">Accessories</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/virtual-try-on">Virtual Try-On</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Company</h3>
            <ul className={"\x73pace-y-2"}>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/about-us">About Us</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/contact-us">Contact</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/frequently-asked-questions">FAQ</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/resources">Resources</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="#">Using your account</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/help">Support &amp; Help</a>
              </li>
              <li>
                <button onClick={onInstall} className="text-sm text-gray-400 transition-colors hover:text-white" type="button">Install the app</button>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/returns-policy">Returns Policy</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/warranty">Warranty Information</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/terms">Terms of Service</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/privacy-policy">Privacy Policy</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/cookie-settings">Cookie settings</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/order-tracking">Order Tracking</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/reviews">Customer Reviews</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <ul className={"\x73pace-y-3"}>
              <li className={"flex items-center \x73pace-x-3"}>
                <svg className="lucide-icon lucide shrink-0 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="tel:+233300000001">+233 30 000 0001</a>
              </li>
              <li className={"flex items-center \x73pace-x-3"}>
                <svg className="lucide-icon lucide shrink-0 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="mailto:hello@affordablesgh.com">hello@affordablesgh.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={"mt-12 \x62order-t \x62order-gray-700 pt-6 text-center text-sm text-gray-400"}>
          <p>© 2026 Affordables. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}

type ImportedOverlay = "search" | "help" | null;

// Dark-theme token values observed on the source site, scoped to the rebuilt popups.
const importedDialogTokens = {
  "--background": "oklch(16% .012 255)",
  "--foreground": "oklch(96% .005 255)",
  "--card": "oklch(20% .013 255)",
  "--popover": "oklch(21% .014 255)",
  "--primary": "oklch(92% .01 255)",
  "--primary-foreground": "oklch(21% .014 255)",
  "--muted": "oklch(26% .016 255)",
  "--muted-foreground": "oklch(70% .02 255)",
  "--accent": "oklch(28% .02 255)",
  "--accent-foreground": "oklch(96% .005 255)",
  "--border": "oklch(100% 0 0/.09)",
  "--input": "oklch(100% 0 0/.13)",
  "--ring": "oklch(55% .04 255)",
} as CSSProperties;

function useImportedChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(true);
  const [overlay, setOverlay] = useState<ImportedOverlay>(null);
  const overlayTrigger = useRef<HTMLElement | null>(null);
  const openOverlay = (kind: ImportedOverlay) => (event: ImportedMouseEvent<HTMLElement>) => {
    overlayTrigger.current = event.currentTarget;
    setOverlay(kind);
  };
  const closeOverlay = () => {
    setOverlay(null);
    overlayTrigger.current?.focus();
  };
  useEffect(() => {
    if (!overlay && !menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (overlay) {
        setOverlay(null);
        overlayTrigger.current?.focus();
      } else setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [overlay, menuOpen]);
  return {
    menuOpen,
    onMenuToggle: () => setMenuOpen((open) => !open),
    onSearch: openOverlay("search"),
    onHelp: openOverlay("help"),
    overlay,
    closeOverlay,
    promoOpen,
    onPromoClose: () => setPromoOpen(false),
  };
}

function ImportedPromoBanner({ onClose }: { onClose: () => void }) {
  return (
    <div style={importedDialogTokens} data-website-chrome="" className={"relative! mt-20! -mb-15! bg-primary! px-4! py-2! text-primary-foreground!"}>
      <div className={"container! mx-auto! flex! items-center! justify-center! gap-4! text-center! text-sm! font-medium! sm:text-base!"}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-megaphone hidden! h-5! w-5! sm:block!"}>
          <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
          <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
          <path d="M8 6v8" />
        </svg>
        {" "}
        <span>
          {"5% off everything this season Use code "}
          <strong className={"mx-1! rounded! bg-white/20! px-1.5! py-0.5! font-black! tracking-wider! uppercase!"}>
            {"TESTPROMO"}
          </strong>
          {" for 5% off!"}
        </span>
        {" "}
        <a href="/promotions" className={"ml-2! underline! hover:text-white/80!"}>
          {"Details"}
        </a>
      </div>
      {" "}
      <button type="button" aria-label="Dismiss" onClick={onClose} className={"absolute! top-1/2! right-2! -translate-y-1/2! rounded-full! p-1! hover:bg-white/10!"}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-x h-4! w-4!"}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  );
}

function ImportedMobileMenu({ onSearch }: { onSearch: (event: ImportedMouseEvent<HTMLElement>) => void }) {
  return (
      <div className={"fixed! inset-0! z-40! h-fit! max-h-[90vh]! overflow-y-auto! bg-gray-100/70! pt-20! text-gray-700! md:hidden! dark:bg-neutral-900/70! dark:text-neutral-200!"}>
        <div className={"container! mx-auto! flex! flex-col! space-y-6! px-4! py-8!"}>
          <a href="/" className={"text-lg! font-medium! hover:text-primary!"}>
            {"Home"}
          </a>
          {" "}
          <a href="/store" className={"text-lg! font-medium! hover:text-primary!"}>
            {"Shop"}
          </a>
          {" "}
          <a href="/virtual-try-on" className="text-lg! font-medium! hover:text-primary!">Virtual try-on</a>
          <a href="/resources" className={"text-lg! font-medium! hover:text-primary!"}>
            {"Resources"}
          </a>
          {" "}
          <a href="/frequently-asked-questions" className={"text-lg! font-medium! hover:text-primary!"}>
            {"FAQ"}
          </a>
          {" "}
          <a href="/about-us" className={"text-lg! font-medium! hover:text-primary!"}>
            {"About"}
          </a>
          {" "}
          <a href="/contact-us" className={"text-lg! font-medium! hover:text-primary!"}>
            {"Contact"}
          </a>
          {" "}
          <a href="/auth" className={"text-lg! font-medium! hover:text-primary!"}>
            {"Login / Register"}
          </a>
          {" "}
          <div className={"flex! items-center! space-x-4! pt-4!"}>
            <button type="button" aria-label="Search" data-testid="navbar-search-mobile" aria-haspopup="dialog" onClick={onSearch} className={"rounded-full! p-2! transition-colors! hover:bg-gray-100!"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search text-primary! dark:text-neutral-400!"}>
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>
            </button>
            {" "}
            <a href="/cart" className={"relative! rounded-full! p-2! transition-colors! hover:bg-gray-100!"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart text-primary! dark:text-neutral-400!"}>
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              {" "}
            </a>
            {" "}
            <button data-slot="button" className={"focus-visible:border-ring! focus-visible:ring-ring/50! aria-invalid:ring-destructive/20! dark:aria-invalid:ring-destructive/40! aria-invalid:border-destructive! inline-flex! shrink-0! items-center! justify-center! gap-2! whitespace-nowrap! text-sm! font-medium! outline-none! focus-visible:ring-[3px]! disabled:pointer-events-none! disabled:opacity-50! aria-disabled:pointer-events-none! aria-disabled:opacity-50! [&_svg:not([class*='size-'])]:size-4! [&_svg]:pointer-events-none! [&_svg]:shrink-0! shadow-xs! hover:bg-primary/90! size-9! group bg-transparent! [&_svg]:size-[1.3rem]! rounded-full! p-2! text-primary! transition-colors! dark:text-neutral-400! [&_svg]:stroke-primary! dark:[&_svg]:stroke-neutral-400!"} type="button" id="imported-menu-c8" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-popover-trigger="" aria-label="Appearance: Auto" title="Appearance: Auto">
              {" "}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun h-[1.2rem]! w-[1.2rem]! scale-100! rotate-0! stroke-white! group-hover:stroke-white! stroke-2! transition-all! dark:scale-0! dark:-rotate-90!"}>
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
              {" "}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon absolute! h-[1.2rem]! w-[1.2rem]! scale-0! rotate-90! stroke-white! group-hover:stroke-white! transition-all! dark:scale-100! dark:rotate-0!"}>
                <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
              </svg>
            </button>
            {" "}
          </div>
        </div>
      </div>
  );
}

function ImportedDialogs({ overlay, onClose }: { overlay: ImportedOverlay; onClose: () => void }) {
  if (!overlay) return null;
  return (
    <div style={importedDialogTokens}>
      <div className="fixed! inset-0! z-[60]! bg-black/50!" data-dialog-overlay="" onClick={onClose} />
      {overlay === "search" ? (
      <div data-testid="search-palette" data-palette-mode="dialog" aria-label="Search" className={"fixed! top-[12vh]! left-1/2! z-[70]! flex! max-h-[70vh]! w-[calc(100%-2rem)]! max-w-xl! -translate-x-1/2! flex-col! overflow-hidden! rounded-xl! border! bg-background! text-foreground! shadow-lg!"} id="imported-dialog-c3" role="dialog" aria-modal="true" data-dialog-content="" tabIndex={-1} data-state="open" aria-describedby="imported-dialog-c9" aria-labelledby="imported-dialog-c8">
        <div className={"sr-only!"} id="imported-dialog-c8" role="heading" aria-level={2} data-dialog-title="" data-state="open">
          {"Search"}
        </div>
        {" "}
        <div className={"sr-only!"} id="imported-dialog-c9" data-dialog-description="" data-state="open">
          {"Type to find products, pages, answers and guides. Use the arrow keys to move and Enter to open."}
        </div>
        {" "}
        <div className={"flex! items-center! gap-2! border-b! px-3! py-2!"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search size-5! shrink-0! text-muted-foreground!"} aria-hidden="true">
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
          {" "}
          <input type="search" inputMode="search" enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={100} role="combobox" aria-expanded="true" aria-controls="palette-list" aria-label="Search the shop" placeholder="Search products, pages, help…" data-testid="search-input" autoFocus className={"h-11! min-w-0! flex-1! bg-transparent! text-base! outline-none! placeholder:text-muted-foreground!"} aria-activedescendant="palette-option-0" />
          {" "}
          <kbd className={"hidden! rounded! border! px-1.5! py-0.5! text-xs! text-muted-foreground! sm:inline!"}>
            {"Esc"}
          </kbd>
        </div>
        {" "}
        <div id="palette-list" role="listbox" aria-label="Search results" className={"min-h-0! flex-1! overflow-y-auto! overscroll-contain! p-2!"}>
          <div role="group" aria-label="Suggested" data-testid="search-group-suggested">
            <p className={"px-2! pt-2! pb-1! text-xs! font-semibold! tracking-wide! text-muted-foreground! uppercase!"}>
              {"Suggested"}
            </p>
            {" "}
            <a role="option" data-testid="search-result" className={"flex! min-h-11! flex-col! justify-center! rounded-md! px-3! py-1.5! data-[active=true]:bg-accent! data-[active=true]:text-accent-foreground!"} id="palette-option-0" href="/store" aria-selected="true" data-active="true">
              <span className={"truncate! text-sm! font-medium!"}>
                {"Shop"}
              </span>
              {" "}
              <span className={"truncate! text-xs! text-muted-foreground!"}>
                {"Website"}
              </span>
            </a>
            <a role="option" data-testid="search-result" className={"flex! min-h-11! flex-col! justify-center! rounded-md! px-3! py-1.5! data-[active=true]:bg-accent! data-[active=true]:text-accent-foreground!"} id="palette-option-1" href="/order-tracking" aria-selected="false" data-active="false">
              <span className={"truncate! text-sm! font-medium!"}>
                {"Track an order"}
              </span>
              {" "}
              <span className={"truncate! text-xs! text-muted-foreground!"}>
                {"Website"}
              </span>
            </a>
            <a role="option" data-testid="search-result" className={"flex! min-h-11! flex-col! justify-center! rounded-md! px-3! py-1.5! data-[active=true]:bg-accent! data-[active=true]:text-accent-foreground!"} id="palette-option-2" href="/frequently-asked-questions" aria-selected="false" data-active="false">
              <span className={"truncate! text-sm! font-medium!"}>
                {"Frequently asked questions"}
              </span>
              {" "}
              <span className={"truncate! text-xs! text-muted-foreground!"}>
                {"Website"}
              </span>
            </a>
            <a role="option" data-testid="search-result" className={"flex! min-h-11! flex-col! justify-center! rounded-md! px-3! py-1.5! data-[active=true]:bg-accent! data-[active=true]:text-accent-foreground!"} id="palette-option-3" href="/contact-us" aria-selected="false" data-active="false">
              <span className={"truncate! text-sm! font-medium!"}>
                {"Contact us"}
              </span>
              {" "}
              <span className={"truncate! text-xs! text-muted-foreground!"}>
                {"Website"}
              </span>
            </a>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      ) : (
      <div data-testid="help-panel" data-help-mode="dialog" aria-label="Help" className={"fixed! top-[8vh]! left-1/2! z-[70]! flex! max-h-[84vh]! w-[calc(100%-2rem)]! max-w-xl! -translate-x-1/2! flex-col! overflow-hidden! rounded-xl! border! bg-background! text-foreground! shadow-lg!"} id="imported-dialog-c5" role="dialog" aria-modal="true" data-dialog-content="" tabIndex={-1} data-state="open" aria-describedby="imported-dialog-c11" aria-labelledby="imported-dialog-c10">
        <div className={"sr-only!"} id="imported-dialog-c10" role="heading" aria-level={2} data-dialog-title="" data-state="open">
          {"Help"}
        </div>
        {" "}
        <div className={"sr-only!"} id="imported-dialog-c11" data-dialog-description="" data-state="open">
          {"Ask a question to find answers, guides and ways to contact us."}
        </div>
        {" "}
        <div className={"flex! items-center! gap-2! border-b! px-3! py-2!"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search size-5! shrink-0! text-muted-foreground!"} aria-hidden="true">
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
          {" "}
          <input type="search" inputMode="search" enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Ask a question" placeholder="How can we help? e.g. delivery, returns" data-testid="help-input" autoFocus className={"h-11! min-w-0! flex-1! bg-transparent! text-base! outline-none! placeholder:text-muted-foreground!"} maxLength={200} />
          {" "}
          <button className={"rounded-md! px-2! py-2! text-sm! font-medium! text-primary!"} data-testid="help-close" type="button" onClick={onClose} id="imported-dialog-c12" data-dialog-close="" tabIndex={0} data-state="open">
            {"Close"}
          </button>
        </div>
        {" "}
        <div className={"min-h-0! flex-1! space-y-4! overflow-y-auto! overscroll-contain! p-3!"} data-testid="help-results">
          {" "}
          <div role="group" data-testid="help-faqs" aria-label="Popular questions">
            <p className={"pb-1! text-xs! font-semibold! tracking-wide! text-muted-foreground! uppercase!"}>
              {"Popular questions"}
            </p>
            {" "}
            <ul className={"space-y-2!"}>
              <li>
                <a href="/frequently-asked-questions" data-testid="help-faq" className={"block! rounded-md! border! p-3! hover:bg-accent!"}>
                  <span className={"block! text-sm! font-medium!"}>
                    {"What are the different types of prescription lenses available?"}
                  </span>
                  {" "}
                  <span className={"mt-1! block! text-xs! text-muted-foreground!"}>
                    {"We offer several types of prescription lenses to suit different vision needs: single vision lenses (for one visual distance), bifocal lenses (with two distinct viewing areas for near and far vision),…"}
                  </span>
                </a>
              </li>
              <li>
                <a href="/frequently-asked-questions" data-testid="help-faq" className={"block! rounded-md! border! p-3! hover:bg-accent!"}>
                  <span className={"block! text-sm! font-medium!"}>
                    {"What's the difference between progressive and bifocal lenses?"}
                  </span>
                  {" "}
                  <span className={"mt-1! block! text-xs! text-muted-foreground!"}>
                    {"Bifocal lenses have two distinct areas with a visible line separating them - typically the upper portion for distance viewing and the lower portion for near vision. Progressive lenses provide correct…"}
                  </span>
                </a>
              </li>
              <li>
                <a href="/frequently-asked-questions" data-testid="help-faq" className={"block! rounded-md! border! p-3! hover:bg-accent!"}>
                  <span className={"block! text-sm! font-medium!"}>
                    {"How do I understand eyeglass frame measurements?"}
                  </span>
                  {" "}
                  <span className={"mt-1! block! text-xs! text-muted-foreground!"}>
                    {"Frame measurements are typically represented by three numbers, such as 52-18-140. The first number (52) represents the lens width in millimeters. The second number (18) indicates the bridge width, or…"}
                  </span>
                </a>
              </li>
            </ul>
          </div>
          {" "}
          <a href="/help" data-testid="help-open-support" className={"flex! min-h-11! items-center! justify-center! rounded-md! border! px-3! text-sm! font-medium! text-primary! hover:bg-accent!"}>
            {"Open Support & Help"}
          </a>
          {" "}
          <section data-testid="help-contact" aria-label="Contact us" className={"rounded-xl! border! bg-muted/40! p-3! text-sm!"}>
            <h3 className={"mb-2! font-semibold!"}>
              {"Still need help? Talk to us"}
            </h3>
            {" "}
            <ul className={"space-y-1!"}>
              <li>
                <a data-testid="help-contact-email" className={"flex! min-h-11! items-center! gap-2! rounded-md! px-2! hover:bg-accent!"} href="mailto:hello@affordablesgh.com">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-mail size-4! shrink-0!"} aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                  {" "}
                  <span className={"truncate!"}>
                    {"hello@affordablesgh.com"}
                  </span>
                </a>
              </li>
              <li>
                <a data-testid="help-contact-phone" className={"flex! min-h-11! items-center! gap-2! rounded-md! px-2! hover:bg-accent!"} href="tel:+233300000001">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-phone size-4! shrink-0!"} aria-hidden="true">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                  {"+233 30 000 0001"}
                </a>
              </li>
            </ul>
            {" "}
            <a data-testid="help-contact-page" className={"mt-2! flex! min-h-11! items-center! rounded-md! px-2! font-medium! text-primary! hover:underline!"} href="/contact-us">
              {"Open the Contact page"}
            </a>
          </section>
        </div>
      </div>
      )}
    </div>
  );
}

