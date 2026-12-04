import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/resources.css?raw";

export const Route = createFileRoute("/resources")({
  head: () => ({ meta: [{ title: "Resources — Affordables" }] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const [activeSlide0, setActiveSlide0] = useState(0);
  useImportedLayout();
  const carouselContent0 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<section aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} tabIndex={-1} aria-label="Notifications alt+T" />
<div className={"\x66lex \x6din-h-screen \x66lex-col \x62g-white \x64ark:\x62g-stone-950"}>
  <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
        <picture>
          <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
          <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
          <img className={"\x68-10 \x77-auto"} alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
        </picture>
      </a>
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="#">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"\x68idden \x69tems-center \x73pace-x-4 \x6dd:\x66lex"}><button type="button" aria-label="Search" title="Search (Ctrl+K)" className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x72elative \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x73ize-9 group \x62g-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x72ounded-full \x70-2 \x74ext-white \x68over:\x62g-white/\x315 \x74ransition-colors"} type="button" id="bits-c1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"\x7a-50 \x72ounded-full \x70-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 \x74ransition-colors"} aria-label="Open menu" aria-expanded="false" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-menu \x74ext-white"}>
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  </header>
  <main data-app-page-main="" className={"\x67row"}>
    <div className={"\x67row \x70t-32"}>
      <div className={"\x63ontainer \x6dx-auto \x6db-16 \x70x-4"}>
        <div className={"\x6db-12 \x74ext-center"}>
          <h1 className={"section-heading \x6db-4 \x74ext-4xl"}>Eyewear Resources</h1>
          <p className={"\x6dx-auto \x6dax-w-2xl \x74ext-lg \x74ext-muted-foreground"}>Expert guides, tips, and information to help you make informed decisions about your eyewear and eye health.</p>
        </div>
        <div className={"\x6dx-auto \x6db-12 \x66lex \x6dax-w-4xl \x66lex-col \x69tems-center \x6austify-between \x72ounded-lg \x62g-primary/\x35 \x70-6 \x6dd:\x66lex-row"}>
          <div className={"\x6db-4 \x66lex-1 \x6dd:\x6dr-6 \x6dd:\x6db-0"}>
            <h2 className={"\x6db-2 \x74ext-xl \x66ont-semibold"}>Virtual Try-On Now Available!</h2>
            <p className={"\x74ext-muted-foreground"}>Upload a photo and see how our frames look on your face before you buy.</p>
          </div>
          <a href="/virtual-try-on">
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-10 \x72ounded-md \x70x-6 \x68as-[>\x73vg]:\x70x-4"} type="button"> Try Frames Now</button>
          </a>
        </div>
        <div className={"\x68idden \x6dd:\x62lock"}>
          <div className={"\x6dx-auto \x6db-6 \x77-full \x6dax-w-4xl"} id="bits-c2" data-orientation="horizontal">
            <div className={"\x6db-8 \x66lex \x6austify-center"}>
              <div className={"\x69tems-center \x72ounded-md \x62g-muted \x74ext-muted-foreground \x66lex \x68-auto \x66lex-wrap \x6austify-start \x67ap-2 \x70-2"} id="bits-c3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
                <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" data-site-import-carousel-tab="0-0">All</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c5" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-1">Eye Health</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c6" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-2">Fit Guides</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c7" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-3">Lens Guides</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c8" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-4">Care &amp; Maintenance</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c9" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-5">Face Shape Guides</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c10" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-6">Frame Size Information</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c11" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-7">Frame Materials</button>
              </div>
            </div>
          </div>
        </div>
        <div className={"\x6db-6 \x6dd:\x68idden"}>
          <div className={"bb-custom-select-container bb-customSelect"}>
            <span className={"bb-custom-select-opener"} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-bx4e7-panel" aria-activedescendant="bb-customSelect-bx4e7-selectedOption" tabIndex={0}>
              <span>All</span>
            </span>
            <select className={"\x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-sm"} tabIndex={-1} defaultValue="all">
              <option value="all">All</option>
              <option value="eyehealth">Eye Health</option>
              <option value="fitguide">Fit Guides</option>
              <option value="lensguide">Lens Guides</option>
              <option value="caretips">Care &amp; Maintenance</option>
              <option value="faceshape">Face Shape Guides</option>
              <option value="framesize">Frame Size Information</option>
              <option value="framematerial">Frame Materials</option>
            </select>
            <div id="bb-customSelect-bx4e7-panel" className={"bb-custom-select-panel"} role="listbox">
              <div className={"bb-custom-select-option bb-is-selected bb-has-focus"} role="option" id="bb-customSelect-bx4e7-selectedOption">All</div>
              <div className={"bb-custom-select-option"} role="option">Eye Health</div>
              <div className={"bb-custom-select-option"} role="option">Fit Guides</div>
              <div className={"bb-custom-select-option"} role="option">Lens Guides</div>
              <div className={"bb-custom-select-option"} role="option">Care &amp; Maintenance</div>
              <div className={"bb-custom-select-option"} role="option">Face Shape Guides</div>
              <div className={"bb-custom-select-option"} role="option">Frame Size Information</div>
              <div className={"bb-custom-select-option"} role="option">Frame Materials</div>
            </div>
          </div>
        </div>
        <div className={"\x6dx-auto \x6db-10 \x6dax-w-3xl"}>
          <div className={"\x72elative"}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x61bsolute \x74op-1/\x32 \x6ceft-3 \x68-5 \x77-5 \x2dtranslate-y-1/\x32 \x74ext-muted-foreground"}>
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x70l-10"} type="text" placeholder="Search articles..." {...({ enterkeyhint: "search" } as any)} />
          </div>
        </div>
        <div className={"\x67rid \x67rid-cols-1 \x67ap-6 \x6dd:\x67rid-cols-2 \x6cg:\x67rid-cols-3"}>
          <a className={"group"} href="/resources/test-article-search-laravel">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Care &amp; Maintenance</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 14, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Laravel Search Test Article</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>Seeded article for trying the article search with the word Laravel.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Laravel Search Test Article" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-fitguide">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Fit Guides</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Fitguide</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about fitguide.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Fitguide" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-lensguide">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Lens Guides</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Lensguide</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about lensguide.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Lensguide" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-caretips">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Care &amp; Maintenance</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Caretips</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about caretips.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Caretips" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-eyehealth">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Eye Health</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Eyehealth</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about eyehealth.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Eyehealth" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-framesize">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Frame Size Information</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Framesize</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about framesize.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Framesize" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-framematerial">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Frame Materials</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Framematerial</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about framematerial.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Framematerial" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-faceshape">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Face Shape Guides</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Faceshape</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about faceshape.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Faceshape" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
        </div>
        <div className={"\x6dt-12 \x74ext-center"}>
          <p className={"\x6db-6 \x74ext-muted-foreground"}>Can't find what you're looking for? Check our <a className={"\x74ext-primary \x75nderline"} href="/frequently-asked-questions">FAQ section</a> or contact our team.</p>
          <a href="/contact-us">
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button"> Contact Us</button>
          </a>
        </div>
      </div>
    </div>
  </main>
  <footer data-website-chrome="" className={"\x62g-primary \x74ext-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"}>
    <div className={"\x63ontainer \x6dx-auto \x70x-4 \x70y-12"}>
      <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x6dd:\x67rid-cols-4"}>
        <div className={"\x73pace-y-4"}>
          <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white "} href="/">
            <picture>
              <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
              <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
              <img className={"\x68-10 \x77-auto"} alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Resources</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/guides/using-your-account">Using your account</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/help">Support &amp; Help</a>
            </li>
            <li>
              <button type="button" className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"}>Install the app</button>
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
<button type="button" aria-label="Help" className={"help-button \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x69nline-flex \x6din-h-11 \x69tems-center \x67ap-2 \x72ounded-full \x62order \x62g-background \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-question-mark \x73ize-5"} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Resources — Affordables</div>
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<section aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} tabIndex={-1} aria-label="Notifications alt+T" />
<div className={"\x66lex \x6din-h-screen \x66lex-col \x62g-white \x64ark:\x62g-stone-950"}>
  <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
        <picture>
          <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
          <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
          <img className={"\x68-10 \x77-auto"} alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
        </picture>
      </a>
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="#">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"\x68idden \x69tems-center \x73pace-x-4 \x6dd:\x66lex"}><button type="button" aria-label="Search" title="Search (Ctrl+K)" className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x72elative \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x73ize-9 group \x62g-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x72ounded-full \x70-2 \x74ext-white \x68over:\x62g-white/\x315 \x74ransition-colors"} type="button" id="bits-c1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"\x7a-50 \x72ounded-full \x70-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 \x74ransition-colors"} aria-label="Open menu" aria-expanded="false" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-menu \x74ext-white"}>
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  </header>
  <main data-app-page-main="" className={"\x67row"}>
    <div className={"\x67row \x70t-32"}>
      <div className={"\x63ontainer \x6dx-auto \x6db-16 \x70x-4"}>
        <div className={"\x6db-12 \x74ext-center"}>
          <h1 className={"section-heading \x6db-4 \x74ext-4xl"}>Eyewear Resources</h1>
          <p className={"\x6dx-auto \x6dax-w-2xl \x74ext-lg \x74ext-muted-foreground"}>Expert guides, tips, and information to help you make informed decisions about your eyewear and eye health.</p>
        </div>
        <div className={"\x6dx-auto \x6db-12 \x66lex \x6dax-w-4xl \x66lex-col \x69tems-center \x6austify-between \x72ounded-lg \x62g-primary/\x35 \x70-6 \x6dd:\x66lex-row"}>
          <div className={"\x6db-4 \x66lex-1 \x6dd:\x6dr-6 \x6dd:\x6db-0"}>
            <h2 className={"\x6db-2 \x74ext-xl \x66ont-semibold"}>Virtual Try-On Now Available!</h2>
            <p className={"\x74ext-muted-foreground"}>Upload a photo and see how our frames look on your face before you buy.</p>
          </div>
          <a href="/virtual-try-on">
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-10 \x72ounded-md \x70x-6 \x68as-[>\x73vg]:\x70x-4"} type="button"> Try Frames Now</button>
          </a>
        </div>
        <div className={"\x68idden \x6dd:\x62lock"}>
          <div className={"\x6dx-auto \x6db-6 \x77-full \x6dax-w-4xl"} id="bits-c2" data-orientation="horizontal">
            <div className={"\x6db-8 \x66lex \x6austify-center"}>
              <div className={"\x69tems-center \x72ounded-md \x62g-muted \x74ext-muted-foreground \x66lex \x68-auto \x66lex-wrap \x6austify-start \x67ap-2 \x70-2"} id="bits-c3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
                <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" data-site-import-carousel-tab="0-0">All</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c5" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-1">Eye Health</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c6" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-2">Fit Guides</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c7" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-3">Lens Guides</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c8" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-4">Care &amp; Maintenance</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c9" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-5">Face Shape Guides</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c10" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-6">Frame Size Information</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-c11" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-7">Frame Materials</button>
              </div>
            </div>
          </div>
        </div>
        <div className={"\x6db-6 \x6dd:\x68idden"}>
          <div className={"bb-custom-select-container bb-customSelect"}>
            <span className={"bb-custom-select-opener"} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-bx4e7-panel" aria-activedescendant="bb-customSelect-bx4e7-selectedOption" tabIndex={0}>
              <span>All</span>
            </span>
            <select className={"\x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-sm"} tabIndex={-1} defaultValue="all">
              <option value="all">All</option>
              <option value="eyehealth">Eye Health</option>
              <option value="fitguide">Fit Guides</option>
              <option value="lensguide">Lens Guides</option>
              <option value="caretips">Care &amp; Maintenance</option>
              <option value="faceshape">Face Shape Guides</option>
              <option value="framesize">Frame Size Information</option>
              <option value="framematerial">Frame Materials</option>
            </select>
            <div id="bb-customSelect-bx4e7-panel" className={"bb-custom-select-panel"} role="listbox">
              <div className={"bb-custom-select-option bb-is-selected bb-has-focus"} role="option" id="bb-customSelect-bx4e7-selectedOption">All</div>
              <div className={"bb-custom-select-option"} role="option">Eye Health</div>
              <div className={"bb-custom-select-option"} role="option">Fit Guides</div>
              <div className={"bb-custom-select-option"} role="option">Lens Guides</div>
              <div className={"bb-custom-select-option"} role="option">Care &amp; Maintenance</div>
              <div className={"bb-custom-select-option"} role="option">Face Shape Guides</div>
              <div className={"bb-custom-select-option"} role="option">Frame Size Information</div>
              <div className={"bb-custom-select-option"} role="option">Frame Materials</div>
            </div>
          </div>
        </div>
        <div className={"\x6dx-auto \x6db-10 \x6dax-w-3xl"}>
          <div className={"\x72elative"}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x61bsolute \x74op-1/\x32 \x6ceft-3 \x68-5 \x77-5 \x2dtranslate-y-1/\x32 \x74ext-muted-foreground"}>
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x70l-10"} type="text" placeholder="Search articles..." {...({ enterkeyhint: "search" } as any)} />
          </div>
        </div>
        <div className={"\x67rid \x67rid-cols-1 \x67ap-6 \x6dd:\x67rid-cols-2 \x6cg:\x67rid-cols-3"}>
          <a className={"group"} href="/resources/test-article-search-laravel">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Care &amp; Maintenance</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 14, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Laravel Search Test Article</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>Seeded article for trying the article search with the word Laravel.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Laravel Search Test Article" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-fitguide">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Fit Guides</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Fitguide</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about fitguide.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Fitguide" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-lensguide">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Lens Guides</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Lensguide</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about lensguide.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Lensguide" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-caretips">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Care &amp; Maintenance</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Caretips</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about caretips.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Caretips" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-eyehealth">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Eye Health</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Eyehealth</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about eyehealth.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Eyehealth" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-framesize">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Frame Size Information</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Framesize</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about framesize.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Framesize" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-framematerial">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Frame Materials</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Framematerial</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about framematerial.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Framematerial" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
          <a className={"group"} href="/resources/test-article-faceshape">
            <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x66lex \x68-full \x66lex-col \x74ransition-shadow \x68over:\x73hadow-md"}>
              <div className={"\x66lex \x66lex-col \x73pace-y-1.\x35 \x70-6 \x70b-4"}>
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x66ont-semibold \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-secondary \x74ext-secondary-foreground \x68over:\x62g-secondary/\x380 \x62order-transparent \x6db-3 \x77-fit"}>Face Shape Guides</span>
                <div className={"\x6db-2 \x74ext-xs \x74ext-muted-foreground"}>Oct 12, 2026</div>
                <div role="heading" aria-level={3} className={"\x66ont-semibold \x74racking-tight \x6cine-clamp-2 \x74ext-xl \x64ark:\x74ext-gray-300"}>Test Article Faceshape</div>
                <p className={"\x74ext-sm \x74ext-muted-foreground \x6cine-clamp-3"}>A short test article about faceshape.</p>
              </div>
              <div className={"\x70-6 \x67row"}>
                <div className={"\x61spect-video \x77-full \x6fverflow-hidden \x72ounded-md \x62g-muted"}>
                  <img className={"\x68-full \x77-full \x6fbject-cover"} src="/site-assets/a822c49f48ee2973.png" alt="Test Article Faceshape" />
                </div>
              </div>
              <div className={"\x66lex \x69tems-center \x70-6 \x70t-0"}>
                <span className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary"}>Read more <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1 \x68-4 \x77-4"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </div>
          </a>
        </div>
        <div className={"\x6dt-12 \x74ext-center"}>
          <p className={"\x6db-6 \x74ext-muted-foreground"}>Can't find what you're looking for? Check our <a className={"\x74ext-primary \x75nderline"} href="/frequently-asked-questions">FAQ section</a> or contact our team.</p>
          <a href="/contact-us">
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button"> Contact Us</button>
          </a>
        </div>
      </div>
    </div>
  </main>
  <footer data-website-chrome="" className={"\x62g-primary \x74ext-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"}>
    <div className={"\x63ontainer \x6dx-auto \x70x-4 \x70y-12"}>
      <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x6dd:\x67rid-cols-4"}>
        <div className={"\x73pace-y-4"}>
          <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white "} href="/">
            <picture>
              <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
              <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
              <img className={"\x68-10 \x77-auto"} alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Resources</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/guides/using-your-account">Using your account</a>
            </li>
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/help">Support &amp; Help</a>
            </li>
            <li>
              <button type="button" className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"}>Install the app</button>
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
<button type="button" aria-label="Help" className={"help-button \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x69nline-flex \x6din-h-11 \x69tems-center \x67ap-2 \x72ounded-full \x62order \x62g-background \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-question-mark \x73ize-5"} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Resources — Affordables</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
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
