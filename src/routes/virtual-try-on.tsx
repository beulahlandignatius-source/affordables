import type { MouseEvent as ImportedMouseEvent } from "react";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/virtual-try-on.css?raw";

export const Route = createFileRoute("/virtual-try-on")({
  head: () => ({ meta: [{"title": "Virtual Try-On — Affordables"}, {"name": "description", "content": "Upload your photo or use your camera, and try on our frames virtually to find your perfect match."}, {"property": "og:title", "content": "Virtual Try-On — Affordables"}, {"property": "og:description", "content": "Upload your photo or use your camera, and try on our frames virtually to find your perfect match."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const { menuOpen, onMenuToggle, onSearch, onHelp, overlay, closeOverlay } = useImportedChrome();
  const [installOpen, setInstallOpen] = useState(false);
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const [activeSlide2, setActiveSlide2] = useState(0);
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
  const carouselContent0 = (<>
{activeSlide2 === 0 && <Fragment key={0}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} />
<div className={"\x66lex \x6din-h-screen \x66lex-col \x62g-white \x64ark:\x62g-stone-950"}>
  <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={menuOpen ? { height: "560px", backgroundColor: "transparent" } : { height: "80px" }} data-import-menu-open={menuOpen ? "true" : undefined} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
        <picture>
          <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
          <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
          <img className={"\x68-10 \x77-auto"} alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
        </picture>
      </a>
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="#">Virtual try-on</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"\x68idden \x69tems-center \x73pace-x-4 \x6dd:\x66lex"}><button onClick={onSearch} type="button" aria-label="Search" title="Search (Ctrl+K)" className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x72elative \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x73ize-9 group \x62g-transparent [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x72ounded-full \x70-2 \x74ext-white \x68over:\x62g-white/\x315 \x74ransition-colors"} type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"dark:bg-transparent\",\"dark:hover:bg-white/10\",\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"dark:bg-transparent\",\"dark:hover:bg-white/10\",\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-white \x67roup-hover:\x73troke-white \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":633}}"}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":633}}"}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"\x7a-50 \x72ounded-full \x70-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 \x74ransition-colors"} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={onMenuToggle} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-menu \x74ext-white"}>
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  {menuOpen && <ImportedMobileMenu onSearch={onSearch} />}
  </header>
  <main data-app-page-main="" className={"\x67row"}>
    <video className={"\x68idden"} playsInline muted preload="auto" />
    <main className={"\x67row \x70t-32 \x70b-16"}>
      <div className={"\x63ontainer \x6dx-auto \x70x-4"}>
        <div className={"\x6db-8 \x74ext-center"}>
          <h1 className={"\x6db-2 \x74ext-4xl \x66ont-bold"}>Virtual Try-On</h1>
          <p className={"\x6dx-auto \x6dax-w-2xl \x74ext-lg \x74ext-muted-foreground"}>Upload your photo or use your camera, and try on our frames virtually to find your perfect match.</p>
        </div>
        <div className={"\x6dx-auto \x6dax-w-5xl"} id="bits-s2" data-orientation="horizontal">
          <div className={"\x68-10 \x69tems-center \x6austify-center \x72ounded-md \x62g-muted \x70-1 \x74ext-muted-foreground \x6dx-auto \x6db-8 \x67rid \x77-full \x6dax-w-md \x67rid-cols-2"} id="bits-s3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
            <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-s4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-s6" data-site-import-carousel-tab="0-0">Upload Photo</button>
            <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-s5" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-s7" data-site-import-carousel-tab="0-1">Use Camera</button>
          </div>
          <div className={"\x6dt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x73pace-y-4"} id="bits-s6" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-s4">
            <div className={"\x72ounded-lg \x62order-2 \x62order-dashed \x62order-gray-300 \x70-12 \x74ext-center \x64ark:\x62order-gray-300/\x320"}>
              <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-4"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-upload \x68-12 \x77-12 \x74ext-gray-400"}>
                  <path d="M12 3v12" />
                  <path d="m17 8-5-5-5 5" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                </svg>
                <h3 className={"\x74ext-lg \x66ont-medium"}>Upload a front-facing photo</h3>
                <p className={"\x6dax-w-md \x74ext-sm \x74ext-muted-foreground"}>For best results, use a well-lit photo where your face is clearly visible. The photo stays on your device.</p>
                <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button">{" "}Choose Photo</button>
                <input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" className={"\x68idden"} />
              </div>
            </div>
          </div>
          <div className={"\x6dt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x73pace-y-4"} id="bits-s7" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal" aria-labelledby="bits-s5">
            <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x6cg:\x67rid-cols-5"}>
              <div className={"\x73pace-y-4 \x6cg:\x63ol-span-3"}>
                <div className={"\x72elative \x72ounded-lg \x62g-gray-50 \x70-4"}>
                  <div className={"\x72elative \x66lex \x66lex-col \x69tems-center \x6austify-center \x67ap-2"}>
                    <picture style={{ display: "contents" }}>
                      <source media="(max-width: 767px)" srcSet="data:image/webp;base64,UklGRmICAABXRUJQVlA4WAoAAAAQAAAAVwIAwQEAQUxQSB0AAAABBxARETCQts3829/+RPQ/w3/+85///Oc///lfbgBWUDggHgIAAFA+AJ0BKlgCwgE+MRiMRKIhoRAEACADBLS3cLuwjaAE9gHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ycKAD+//gtkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" />
                      <img width="600" height="450" className={"\x6dax-h-[\x370vh] \x6dax-w-full \x6fbject-contain"} src="data:image/webp;base64,UklGRmICAABXRUJQVlA4WAoAAAAQAAAAVwIAwQEAQUxQSB0AAAABBxARETCQts3829/+RPQ/w3/+85///Oc///lfbgBWUDggHgIAAFA+AJ0BKlgCwgE+MRiMRKIhoRAEACADBLS3cLuwjaAE9gHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ycKAD+//gtkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" data-site-import-static-fallback="canvas" alt="" />
                    </picture>
                  </div>
                </div>
                <div className={"\x66lex \x66lex-wrap \x6austify-center \x67ap-3"}>
                  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button" disabled>{" "}Take a snapshot</button>
                </div>
                <p className={"\x74ext-center \x74ext-sm \x74ext-muted-foreground"}>Your camera image stays on your device. Nothing is uploaded or saved.</p>
              </div>
              <div className={"\x6cg:\x63ol-span-2"}>
                <div className={"\x68-full \x72ounded-lg \x62g-gray-50 \x70-4"}>
                  <h3 className={"\x6db-4 \x66ont-medium"}>Select a Frame</h3>
                  <div className={"\x73hrink-0 \x62g-border \x68-px \x77-full \x6db-4"} id="bits-s8" role="separator" aria-orientation="horizontal" data-orientation="horizontal" />
                  <div className={"\x6dax-h-[\x3500px] \x6fverflow-y-auto \x70r-2"}>
                    <div className={"\x73pace-y-6"}>
                      <div className={"\x73pace-y-4"}>
                        <h4 className={"\x74ext-sm \x66ont-medium"} />
                        <div className={"\x67rid \x67rid-cols-1 \x67ap-4"}>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/58fd87c44f6c3a10.png" alt="test product in stock" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product in stock</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/04dd2ca24d6427fa.png" alt="test product low stock" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product low stock</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/3c9d945e9efb1ea4.png" alt="test product no image" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product no image</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/499418d06fb34246.png" alt="test product featured" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product featured</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/7ccc37bf671229aa.png" alt="test product variants" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product variants</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$34.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/06a050cef770eade.png" alt="test product discounted" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product discounted</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$49.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/e512cadd82cc18e6.png" alt="test product long text" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product long text</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x73hrink-0 \x62g-border \x68-px \x77-full"} id="bits-s9" role="separator" aria-orientation="horizontal" data-orientation="horizontal" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"\x6dx-auto \x6dt-16 \x6dax-w-3xl"}>
          <h2 className={"\x6db-4 \x74ext-center \x74ext-2xl \x66ont-bold"}>How Virtual Try-On Works</h2>
          <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x74ext-center \x6dd:\x67rid-cols-3"}>
            <div className={"\x70-4"}>
              <div className={"\x6dx-auto \x6db-4 \x66lex \x68-12 \x77-12 \x69tems-center \x6austify-center \x72ounded-full \x62g-primary/\x310"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-upload \x68-6 \x77-6 \x74ext-primary"}>
                  <path d="M12 3v12" />
                  <path d="m17 8-5-5-5 5" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                </svg>
              </div>
              <h3 className={"\x6db-2 \x66ont-semibold"}>Upload Your Photo</h3>
              <p className={"\x74ext-sm \x74ext-muted-foreground"}>Choose a front-facing photo with good lighting for the best results.</p>
            </div>
            <div className={"\x70-4"}>
              <div className={"\x6dx-auto \x6db-4 \x66lex \x68-12 \x77-12 \x69tems-center \x6austify-center \x72ounded-full \x62g-primary/\x310"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x68-6 \x77-6 \x74ext-primary"}>
                  <circle cx="12" cy="7" r="4" />
                  <path d="M2 21c0-5 5-9 10-9s10 4 10 9" />
                </svg>
              </div>
              <h3 className={"\x6db-2 \x66ont-semibold"}>Select Frames</h3>
              <p className={"\x74ext-sm \x74ext-muted-foreground"}>Browse our collection and click on any frame to see how it looks on you.</p>
            </div>
            <div className={"\x70-4"}>
              <div className={"\x6dx-auto \x6db-4 \x66lex \x68-12 \x77-12 \x69tems-center \x6austify-center \x72ounded-full \x62g-primary/\x310"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x68-6 \x77-6 \x74ext-primary"}>
                  <path d="M2 9V5c0-1.1.9-2 2-2h4" />
                  <path d="M2 13v4c0 1.1.9 2 2 2h4" />
                  <path d="M22 9V5c0-1.1-.9-2-2-2h-4" />
                  <path d="M22 13v4c0-1.1-.9 2-2 2h-4" />
                  <path d="M12 22v-5" />
                  <path d="M12 7V2" />
                </svg>
              </div>
              <h3 className={"\x6db-2 \x66ont-semibold"}>Find Your Perfect Match</h3>
              <p className={"\x74ext-sm \x74ext-muted-foreground"}>Once you find a frame you like, view details and add it to your cart.</p>
            </div>
          </div>
        </div>
        <div className={"\x6dx-auto \x6dt-16 \x6dax-w-4xl \x72ounded-lg \x62g-primary/\x35 \x70-8"}>
          <h2 className={"section-heading \x6db-2 \x74ext-center \x74ext-2xl \x66ont-bold"}>Not sure which frames suit you?</h2>
          <p className={"\x6db-6 \x74ext-center \x74ext-muted-foreground"}>Check out our resources to learn more about choosing frames for your face shape.</p>
          <div className={"\x66lex \x6austify-center \x73pace-x-4"}>
            <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" href="/resources">{" "}Face Shape Guides</a>
            <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" href="/faq">{" "}Fit &amp; Size FAQs</a>
          </div>
        </div>
      </div>
    </main>
  </main>
  <footer data-website-chrome="" className={"\x62g-primary \x74ext-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"}>
    <div className={"\x63ontainer \x6dx-auto \x70x-4 \x70y-12"}>
      <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x6dd:\x67rid-cols-4"}>
        <div className={"\x73pace-y-4"}>
          <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white "} href="/">
            <picture>
              <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
              <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
              <img className={"\x68-10 \x77-auto"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
            </picture>
          </a>
          <p className={"\x6dt-4 \x74ext-sm \x74ext-gray-400"}>Premium eyewear for every style. Quality lenses, fashionable frames, and expert prescriptions.</p>
        </div>
        <div>
          <h3 className={"\x6db-4 \x74ext-lg \x66ont-semibold"}>Shop</h3>
          <ul className={"\x73pace-y-2"}>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store">All Products</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store?category=frames">Frames</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store?category=lenses">Lenses</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/prescriptions">Prescriptions</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store?category=accessories">Accessories</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Virtual Try-On</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className={"\x6db-4 \x74ext-lg \x66ont-semibold"}>Company</h3>
          <ul className={"\x73pace-y-2"}>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/about-us">About Us</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/contact-us">Contact</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/frequently-asked-questions">FAQ</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/resources">Resources</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/guides/using-your-account">Using your account</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/help">Support &amp; Help</a>
            </li>
            <li>
              <button onClick={() => setInstallOpen(true)} type="button" className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"}>Install the app</button>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/returns-policy">Returns Policy</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/warranty">Warranty Information</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/terms">Terms of Service</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/cookie-settings">Cookie settings</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/order-tracking">Order Tracking</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/reviews">Customer Reviews</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className={"\x6db-4 \x74ext-lg \x66ont-semibold"}>Contact Us</h3>
          <ul className={"\x73pace-y-3"}>
            <li className={"\x66lex \x69tems-center \x73pace-x-3"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-phone \x73hrink-0 \x74ext-gray-400"}>
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="tel:+233300000001">+233 30 000 0001</a>
            </li>
            <li className={"\x66lex \x69tems-center \x73pace-x-3"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-mail \x73hrink-0 \x74ext-gray-400"}>
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="mailto:hello@affordablesgh.com">hello@affordablesgh.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"\x6dt-12 \x62order-t \x62order-gray-700 \x70t-6 \x74ext-center \x74ext-sm \x74ext-gray-400"}>
        <p>© 2026 Affordables. All rights reserved.</p>
      </div>
    </div>
  </footer>
</div>
<div style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} className={"help-chat-launcher \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x66lex \x66lex-col \x69tems-end \x67ap-2  svelte-69p2m9"}>
  <button aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} type="button" aria-haspopup="menu" className={"\x72elative \x69nline-flex \x6din-h-12 \x69tems-center \x67ap-2 \x72ounded-full \x62g-primary \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-primary-foreground \x73hadow-lg \x68over:\x6fpacity-90"} aria-label="Help and chat" aria-controls="site-import-popup-1">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-question-mark \x73ize-5"} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
    <span className={"\x68idden \x73m:\x69nline"}>Help &amp; chat</span>
  </button>
  <div hidden={openMenu0 === "observed-1" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-1" ? {} : ({ display: "none" })} role="menu" tabIndex={-1} aria-label="Help and chat" className={"\x77-64 \x6dax-w-[\x63alc(\x3100vw-2rem)] \x72ounded-xl \x62order \x62g-popover \x70-1 \x74ext-popover-foreground \x73hadow-xl"} data-site-import-observed-popup="" id="site-import-popup-1"><button type="button" role="menuitem" className={"launcher-row svelte-69p2m9"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-message-circle \x73ize-4"} aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /></svg>{" "}<span>Chat with us</span>{" "}</button> <button type="button" role="menuitem" className={"launcher-row svelte-69p2m9"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x73ize-4"} aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>{" "}<span>Search help and FAQ</span></button> <button type="button" role="menuitem" className={"launcher-row svelte-69p2m9"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-book-open \x73ize-4"} aria-hidden="true"><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg>{" "}<span>Guide for this page</span></button> </div>
</div>
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Virtual Try-On — Affordables</div>
</Fragment>}
{activeSlide2 === 1 && <Fragment key={1}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} />
<div className={"\x66lex \x6din-h-screen \x66lex-col \x62g-white \x64ark:\x62g-stone-950"}>
  <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={menuOpen ? { height: "560px", backgroundColor: "transparent" } : { height: "80px" }} data-import-menu-open={menuOpen ? "true" : undefined} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
        <picture>
          <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
          <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
          <img className={"\x68-10 \x77-auto"} alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
        </picture>
      </a>
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="#">Virtual try-on</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"\x68idden \x69tems-center \x73pace-x-4 \x6dd:\x66lex"}><button onClick={onSearch} type="button" aria-label="Search" title="Search (Ctrl+K)" className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x72elative \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x73ize-9 group \x62g-transparent [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x72ounded-full \x70-2 \x74ext-white \x68over:\x62g-white/\x315 \x74ransition-colors"} type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"dark:bg-transparent\",\"dark:hover:bg-white/10\",\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"dark:bg-transparent\",\"dark:hover:bg-white/10\",\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-white \x67roup-hover:\x73troke-white \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":633}}"}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"stroke-brand\"],\"removed\":[\"stroke-white\",\"group-hover:stroke-white\"],\"threshold\":633}}"}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"\x7a-50 \x72ounded-full \x70-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 \x74ransition-colors"} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={onMenuToggle} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-menu \x74ext-white"}>
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  {menuOpen && <ImportedMobileMenu onSearch={onSearch} />}
  </header>
  <main data-app-page-main="" className={"\x67row"}>
    <video className={"\x68idden"} playsInline muted preload="auto" />
    <main className={"\x67row \x70t-32 \x70b-16"}>
      <div className={"\x63ontainer \x6dx-auto \x70x-4"}>
        <div className={"\x6db-8 \x74ext-center"}>
          <h1 className={"\x6db-2 \x74ext-4xl \x66ont-bold"}>Virtual Try-On</h1>
          <p className={"\x6dx-auto \x6dax-w-2xl \x74ext-lg \x74ext-muted-foreground"}>Upload your photo or use your camera, and try on our frames virtually to find your perfect match.</p>
        </div>
        <div className={"\x6dx-auto \x6dax-w-5xl"} id="bits-s2" data-orientation="horizontal">
          <div className={"\x68-10 \x69tems-center \x6austify-center \x72ounded-md \x62g-muted \x70-1 \x74ext-muted-foreground \x6dx-auto \x6db-8 \x67rid \x77-full \x6dax-w-md \x67rid-cols-2"} id="bits-s3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
            <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-s4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-s6" data-site-import-carousel-tab="0-0">Upload Photo</button>
            <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-s5" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-s7" data-site-import-carousel-tab="0-1">Use Camera</button>
          </div>
          <div className={"\x6dt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x73pace-y-4"} id="bits-s6" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-s4">
            <div className={"\x72ounded-lg \x62order-2 \x62order-dashed \x62order-gray-300 \x70-12 \x74ext-center \x64ark:\x62order-gray-300/\x320"}>
              <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-4"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-upload \x68-12 \x77-12 \x74ext-gray-400"}>
                  <path d="M12 3v12" />
                  <path d="m17 8-5-5-5 5" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                </svg>
                <h3 className={"\x74ext-lg \x66ont-medium"}>Upload a front-facing photo</h3>
                <p className={"\x6dax-w-md \x74ext-sm \x74ext-muted-foreground"}>For best results, use a well-lit photo where your face is clearly visible. The photo stays on your device.</p>
                <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button">{" "}Choose Photo</button>
                <input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" className={"\x68idden"} />
              </div>
            </div>
          </div>
          <div className={"\x6dt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x73pace-y-4"} id="bits-s7" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal" aria-labelledby="bits-s5">
            <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x6cg:\x67rid-cols-5"}>
              <div className={"\x73pace-y-4 \x6cg:\x63ol-span-3"}>
                <div className={"\x72elative \x72ounded-lg \x62g-gray-50 \x70-4"}>
                  <div className={"\x72elative \x66lex \x66lex-col \x69tems-center \x6austify-center \x67ap-2"}>
                    <img width="600" height="450" className={"\x6dax-h-[\x370vh] \x6dax-w-full \x6fbject-contain"} src="data:image/webp;base64,UklGRmICAABXRUJQVlA4WAoAAAAQAAAAVwIAwQEAQUxQSB0AAAABBxARETCQts3829/+RPQ/w3/+85///Oc///lfbgBWUDggHgIAAFA+AJ0BKlgCwgE+MRiMRKIhoRAEACADBLS3cLuwjaAE9gHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ycKAD+//gtkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" data-site-import-static-fallback="canvas" alt="" />
                  </div>
                </div>
                <div className={"\x66lex \x66lex-wrap \x6austify-center \x67ap-3"}>
                  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button" disabled>{" "}Take a snapshot</button>
                </div>
                <p className={"\x74ext-center \x74ext-sm \x74ext-muted-foreground"}>Your camera image stays on your device. Nothing is uploaded or saved.</p>
              </div>
              <div className={"\x6cg:\x63ol-span-2"}>
                <div className={"\x68-full \x72ounded-lg \x62g-gray-50 \x70-4"}>
                  <h3 className={"\x6db-4 \x66ont-medium"}>Select a Frame</h3>
                  <div className={"\x73hrink-0 \x62g-border \x68-px \x77-full \x6db-4"} id="bits-s8" role="separator" aria-orientation="horizontal" data-orientation="horizontal" />
                  <div className={"\x6dax-h-[\x3500px] \x6fverflow-y-auto \x70r-2"}>
                    <div className={"\x73pace-y-6"}>
                      <div className={"\x73pace-y-4"}>
                        <h4 className={"\x74ext-sm \x66ont-medium"} />
                        <div className={"\x67rid \x67rid-cols-1 \x67ap-4"}>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/58fd87c44f6c3a10.png" alt="test product in stock" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product in stock</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/04dd2ca24d6427fa.png" alt="test product low stock" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product low stock</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/3c9d945e9efb1ea4.png" alt="test product no image" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product no image</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/499418d06fb34246.png" alt="test product featured" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product featured</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/7ccc37bf671229aa.png" alt="test product variants" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product variants</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$34.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/06a050cef770eade.png" alt="test product discounted" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product discounted</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$49.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                          <div className={"\n              \x63ursor-pointer \x6fverflow-hidden \x72ounded-md \x62order \x68over:\x62order-primary\n              \x72ing-0\n              \x74ransition-all \x64uration-200\n            "}>
                            <div className={"\x61spect-4/\x33 \x62g-white"}>
                              <img src="/site-assets/e512cadd82cc18e6.png" alt="test product long text" className={"\x68-full \x77-full \x6fbject-contain \x70-2"} />
                            </div>
                            <div className={"\x62g-white \x70-3"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <h5 className={"\x6cine-clamp-1 \x74ext-sm \x66ont-medium"}>test product long text</h5>
                                  <p className={"\x74ext-sm \x74ext-muted-foreground"}>$29.99</p>
                                </div>
                                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x74ext-foreground \x6dl-2"}>Try</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x73hrink-0 \x62g-border \x68-px \x77-full"} id="bits-s9" role="separator" aria-orientation="horizontal" data-orientation="horizontal" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"\x6dx-auto \x6dt-16 \x6dax-w-3xl"}>
          <h2 className={"\x6db-4 \x74ext-center \x74ext-2xl \x66ont-bold"}>How Virtual Try-On Works</h2>
          <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x74ext-center \x6dd:\x67rid-cols-3"}>
            <div className={"\x70-4"}>
              <div className={"\x6dx-auto \x6db-4 \x66lex \x68-12 \x77-12 \x69tems-center \x6austify-center \x72ounded-full \x62g-primary/\x310"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-upload \x68-6 \x77-6 \x74ext-primary"}>
                  <path d="M12 3v12" />
                  <path d="m17 8-5-5-5 5" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                </svg>
              </div>
              <h3 className={"\x6db-2 \x66ont-semibold"}>Upload Your Photo</h3>
              <p className={"\x74ext-sm \x74ext-muted-foreground"}>Choose a front-facing photo with good lighting for the best results.</p>
            </div>
            <div className={"\x70-4"}>
              <div className={"\x6dx-auto \x6db-4 \x66lex \x68-12 \x77-12 \x69tems-center \x6austify-center \x72ounded-full \x62g-primary/\x310"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x68-6 \x77-6 \x74ext-primary"}>
                  <circle cx="12" cy="7" r="4" />
                  <path d="M2 21c0-5 5-9 10-9s10 4 10 9" />
                </svg>
              </div>
              <h3 className={"\x6db-2 \x66ont-semibold"}>Select Frames</h3>
              <p className={"\x74ext-sm \x74ext-muted-foreground"}>Browse our collection and click on any frame to see how it looks on you.</p>
            </div>
            <div className={"\x70-4"}>
              <div className={"\x6dx-auto \x6db-4 \x66lex \x68-12 \x77-12 \x69tems-center \x6austify-center \x72ounded-full \x62g-primary/\x310"}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x68-6 \x77-6 \x74ext-primary"}>
                  <path d="M2 9V5c0-1.1.9-2 2-2h4" />
                  <path d="M2 13v4c0 1.1.9 2 2 2h4" />
                  <path d="M22 9V5c0-1.1-.9-2-2-2h-4" />
                  <path d="M22 13v4c0-1.1-.9 2-2 2h-4" />
                  <path d="M12 22v-5" />
                  <path d="M12 7V2" />
                </svg>
              </div>
              <h3 className={"\x6db-2 \x66ont-semibold"}>Find Your Perfect Match</h3>
              <p className={"\x74ext-sm \x74ext-muted-foreground"}>Once you find a frame you like, view details and add it to your cart.</p>
            </div>
          </div>
        </div>
        <div className={"\x6dx-auto \x6dt-16 \x6dax-w-4xl \x72ounded-lg \x62g-primary/\x35 \x70-8"}>
          <h2 className={"section-heading \x6db-2 \x74ext-center \x74ext-2xl \x66ont-bold"}>Not sure which frames suit you?</h2>
          <p className={"\x6db-6 \x74ext-center \x74ext-muted-foreground"}>Check out our resources to learn more about choosing frames for your face shape.</p>
          <div className={"\x66lex \x6austify-center \x73pace-x-4"}>
            <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" href="/resources">{" "}Face Shape Guides</a>
            <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" href="/faq">{" "}Fit &amp; Size FAQs</a>
          </div>
        </div>
      </div>
    </main>
  </main>
  <footer data-website-chrome="" className={"\x62g-primary \x74ext-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"}>
    <div className={"\x63ontainer \x6dx-auto \x70x-4 \x70y-12"}>
      <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x6dd:\x67rid-cols-4"}>
        <div className={"\x73pace-y-4"}>
          <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white "} href="/">
            <picture>
              <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
              <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
              <img className={"\x68-10 \x77-auto"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
            </picture>
          </a>
          <p className={"\x6dt-4 \x74ext-sm \x74ext-gray-400"}>Premium eyewear for every style. Quality lenses, fashionable frames, and expert prescriptions.</p>
        </div>
        <div>
          <h3 className={"\x6db-4 \x74ext-lg \x66ont-semibold"}>Shop</h3>
          <ul className={"\x73pace-y-2"}>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store">All Products</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store?category=frames">Frames</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store?category=lenses">Lenses</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/prescriptions">Prescriptions</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/store?category=accessories">Accessories</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Virtual Try-On</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className={"\x6db-4 \x74ext-lg \x66ont-semibold"}>Company</h3>
          <ul className={"\x73pace-y-2"}>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/about-us">About Us</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/contact-us">Contact</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/frequently-asked-questions">FAQ</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/resources">Resources</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/guides/using-your-account">Using your account</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/help">Support &amp; Help</a>
            </li>
            <li>
              <button onClick={() => setInstallOpen(true)} type="button" className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"}>Install the app</button>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/returns-policy">Returns Policy</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/warranty">Warranty Information</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/terms">Terms of Service</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/cookie-settings">Cookie settings</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/order-tracking">Order Tracking</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/reviews">Customer Reviews</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className={"\x6db-4 \x74ext-lg \x66ont-semibold"}>Contact Us</h3>
          <ul className={"\x73pace-y-3"}>
            <li className={"\x66lex \x69tems-center \x73pace-x-3"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-phone \x73hrink-0 \x74ext-gray-400"}>
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="tel:+233300000001">+233 30 000 0001</a>
            </li>
            <li className={"\x66lex \x69tems-center \x73pace-x-3"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-mail \x73hrink-0 \x74ext-gray-400"}>
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="mailto:hello@affordablesgh.com">hello@affordablesgh.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"\x6dt-12 \x62order-t \x62order-gray-700 \x70t-6 \x74ext-center \x74ext-sm \x74ext-gray-400"}>
        <p>© 2026 Affordables. All rights reserved.</p>
      </div>
    </div>
  </footer>
</div>
<div style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} className={"help-chat-launcher \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x66lex \x66lex-col \x69tems-end \x67ap-2  svelte-69p2m9"}>
  <button aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} type="button" aria-haspopup="menu" className={"\x72elative \x69nline-flex \x6din-h-12 \x69tems-center \x67ap-2 \x72ounded-full \x62g-primary \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-primary-foreground \x73hadow-lg \x68over:\x6fpacity-90"} aria-label="Help and chat" aria-controls="site-import-popup-1">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-question-mark \x73ize-5"} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
    <span className={"\x68idden \x73m:\x69nline"}>Help &amp; chat</span>
  </button>
  <div hidden={openMenu0 === "observed-1" ? undefined : (true)} style={openMenu0 === "observed-1" ? {} : ({ display: "none" })} role="menu" tabIndex={-1} aria-label="Help and chat" className={"\x77-64 \x6dax-w-[\x63alc(\x3100vw-2rem)] \x72ounded-xl \x62order \x62g-popover \x70-1 \x74ext-popover-foreground \x73hadow-xl"} data-site-import-observed-popup="" id="site-import-popup-1"><button type="button" role="menuitem" className={"launcher-row svelte-69p2m9"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-message-circle \x73ize-4"} aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /></svg>{" "}<span>Chat with us</span>{" "}</button> <button type="button" role="menuitem" className={"launcher-row svelte-69p2m9"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x73ize-4"} aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>{" "}<span>Search help and FAQ</span></button> <button type="button" role="menuitem" className={"launcher-row svelte-69p2m9"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-book-open \x73ize-4"} aria-hidden="true"><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg>{" "}<span>Guide for this page</span></button> </div>
</div>
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Virtual Try-On — Affordables</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
      <ImportedDialogs overlay={overlay} onClose={closeOverlay} />
      <div style={{ display: "contents" }} data-site-import-carousel-root="0">{carouselContent0}</div>

    </>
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
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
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

