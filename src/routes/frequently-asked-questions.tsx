import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/frequently-asked-questions.css?raw";

export const Route = createFileRoute("/frequently-asked-questions")({
  head: () => ({ meta: [{ title: "Frequently Asked Questions — Affordables" }] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const [activeSlide0, setActiveSlide0] = useState(0);
  useImportedLayout();
  const carouselContent0 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} />
<div className={"\x66lex \x6din-h-screen \x66lex-col \x62g-white \x64ark:\x62g-stone-950"}>
  <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"\x68-10 \x77-auto"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="#">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"\x68idden \x69tems-center \x73pace-x-4 \x6dd:\x66lex"}><button type="button" aria-label="Search" title="Search (Ctrl+K)" className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x72elative \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x73ize-9 group \x62g-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x72ounded-full \x70-2 \x74ext-white \x68over:\x62g-white/\x315 \x74ransition-colors"} type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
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
          <h1 className={"section-heading \x6db-4 \x74ext-4xl"}>Frequently Asked Questions</h1>
          <p className={"\x6dx-auto \x6dax-w-2xl \x74ext-lg \x74ext-muted-foreground"}>Find quick answers to common questions about our products, services, and eyecare.</p>
        </div>
        <div className={"\x6dx-auto \x6db-10 \x6dax-w-3xl"}>
          <div className={"\x72elative"}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x61bsolute \x74op-1/\x32 \x6ceft-3 \x68-5 \x77-5 \x2dtranslate-y-1/\x32 \x74ext-muted-foreground"}>
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x70l-10"} type="text" placeholder="Search for answers..." />
          </div>
        </div>
        <div className={"\x6dx-auto \x67rid \x6dax-w-6xl \x67rid-cols-1 \x67ap-8 \x6dd:\x67rid-cols-12"}>
          <div className={"\x6dd:\x63ol-span-8"}>
            <div className={"\x6db-6 \x77-full"} id="bits-s2" data-orientation="horizontal">
              <div className={"\x69tems-center \x6austify-center \x72ounded-md \x62g-muted \x70-1 \x74ext-muted-foreground \x6db-6 \x67rid \x68-auto \x67rid-cols-2 \x67ap-2 \x6dd:\x67rid-cols-5"} id="bits-s3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
                <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" data-site-import-carousel-tab="0-0">All</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s5" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-1">General</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s6" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-2">Prescription</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s7" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-3">Lenses</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s8" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-4">Frames</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s9" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-5">Ordering</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s10" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-6">Shipping</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s11" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-7">Care</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s12" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-8">Warranty</button>
              </div>
            </div>
            <div className={"\x77-full"} id="bits-s13">
              <div className={"\x62order-b"} id="bits-s14" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s15" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s16" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What are the different types of prescription lenses available?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s17" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>We offer several types of prescription lenses to suit different vision needs: single vision lenses (for one visual distance), bifocal lenses (with two distinct viewing areas for near and far vision), and progressive lenses (multifocal lenses without visible lines, providing smooth transition between different visual distances). The right type depends on your specific prescription and lifestyle needs.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-eyehealth">Test Article Eyehealth <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s18" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s19" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s20" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What's the difference between progressive and bifocal lenses?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s21" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Bifocal lenses have two distinct areas with a visible line separating them - typically the upper portion for distance viewing and the lower portion for near vision. Progressive lenses provide correction for near, intermediate, and distance vision without visible lines, offering a more gradual transition between the different prescriptions. Progressive lenses typically look more aesthetically pleasing but may require an adjustment period.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-eyehealth">Test Article Eyehealth <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s22" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s23" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s24" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>How do I understand eyeglass frame measurements?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s25" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Frame measurements are typically represented by three numbers, such as 52-18-140. The first number (52) represents the lens width in millimeters. The second number (18) indicates the bridge width, or the distance between the lenses. The third number (140) shows the temple length, measuring from the hinge to the tip that goes behind your ear. Finding frames with measurements that complement your face size is key to comfortable, properly fitting eyewear.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-fitguide">Test Article Fitguide <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s26" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s27" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s28" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>How do I choose frames that match my face shape?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s29" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Different frame styles complement different face shapes. For round faces, angular or rectangular frames add definition. For square faces, rounded-sm frames soften angles. Oval faces can wear most styles. Heart-shaped faces look great with frames wider at the bottom or rimless styles. Diamond faces suit cat-eye or oval frames. The key is to create balance by choosing frames that contrast with your face shape.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-caretips">Test Article Caretips <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s30" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s31" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s32" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>Why are some lenses thicker than others?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s33" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Lens thickness depends primarily on three factors: your prescription strength, the lens material/index, and the frame size/shape. Stronger prescriptions (especially for nearsightedness) naturally require thicker lenses. Higher-index materials can create thinner lenses for the same prescription. Larger frames or frames with edges far from the center will result in thicker edges for minus prescriptions. We offer various lens indexes from 1.50 to 1.74 to accommodate different prescription strengths.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-lensguide">Test Article Lensguide <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s34" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s35" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s36" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What are high-index lenses and who should use them?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s37" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>High-index lenses are made from materials that bend light more efficiently, allowing them to be thinner and lighter than standard lenses with the same prescription. They're recommended for moderate to strong prescriptions (typically +/-2.50 and above). While they cost more than standard lenses, high-index lenses provide better aesthetics, reduced weight for comfort, and less visual distortion at the edges. We offer indexes of 1.61, 1.67, and 1.74 for increasingly stronger prescriptions.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-lensguide">Test Article Lensguide <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s38" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s39" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s40" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>Do I need blue light filtering lenses?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s41" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Blue light filtering lenses may be beneficial if you spend significant time looking at digital screens. They filter a portion of the blue light emitted by screens, which may help reduce digital eye strain and potentially improve sleep patterns. Consider blue light filtering if you experience eye fatigue, have trouble sleeping after screen use, or spend more than 4 hours daily with digital devices. We offer this as an optional coating on all lens types.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-faceshape">Test Article Faceshape <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s42" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s43" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s44" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>How can I reduce eye strain when using digital devices?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s45" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>To reduce digital eye strain, follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Additionally, position your screen at arm's length and slightly below eye level, adjust screen brightness to match your surroundings, use proper lighting to minimize glare, and consider blue light filtering lenses. It's also important to maintain proper hydration and remember to blink regularly, as screen use can reduce blinking and cause dry eyes.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-faceshape">Test Article Faceshape <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s46" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s47" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s48" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What's the best way to clean my glasses?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s49" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>The best way to clean your glasses is to first rinse them under lukewarm water to remove debris, then apply a drop of mild dish soap to your fingertips and gently clean all surfaces of the lenses and frames. Rinse thoroughly to remove all soap, then dry with a clean, lint-free cloth (microfiber is ideal). Avoid dry-cleaning your lenses, using household cleaners, hot water, paper products, or tissues, all of which can damage your lenses or their coatings.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-framesize">Test Article Framesize <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s50" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s51" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s52" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>Can scratched lenses be repaired?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s53" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Unfortunately, once lenses are scratched, they cannot be truly repaired. Minor surface scratches might be temporarily less visible using commercial products containing wax or polish, but these are only cosmetic fixes. For significant scratches that affect vision, lens replacement is necessary. To prevent scratches, always store glasses in a hard case when not wearing them, clean them properly, and avoid placing them lens-down on any surface.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-framesize">Test Article Framesize <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x6dd:\x63ol-span-4"}>
            <div className={"\x72ounded-lg \x62g-muted \x70-6"}>
              <h3 className={"\x6db-4 \x66lex \x69tems-center \x74ext-lg \x66ont-semibold \x64ark:\x74ext-gray-300"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-book-open \x6dr-2 \x68-5 \x77-5"}><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg> Related Resources</h3>
              <div className={"\x73pace-y-4"}>
                <div className={"group"}>
                  <a href="/resources/test-article-eyehealth">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Eyehealth</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about eyehealth.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-fitguide">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Fitguide</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about fitguide.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-caretips">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Caretips</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about caretips.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-lensguide">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Lensguide</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about lensguide.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-faceshape">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Faceshape</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about faceshape.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-framesize">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Framesize</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about framesize.</p>
                  </a>
                </div>
                <div className={"\x70t-2"}>
                  <a href="/resources">
                    <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-8 \x67ap-1.\x35 \x72ounded-md \x70x-3 \x68as-[>\x73vg]:\x70x-2.\x35 \x77-full"} type="button">{" "}View All Resources</button>
                  </a>
                </div>
              </div>
            </div>
            <div className={"\x6dt-6 \x72ounded-lg \x62g-primary/\x35 \x70-6"}>
              <h3 className={"\x6db-2 \x74ext-lg \x66ont-semibold"}>Still have questions?</h3>
              <p className={"\x6db-4 \x74ext-muted-foreground"}>Our customer service team is ready to help you with any questions or concerns.</p>
              <a href="/contact-us">
                <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="button">{" "}Contact Us</button>
              </a>
            </div>
          </div>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">FAQ</a>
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
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 2) % 2); }} type="button" className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"}>Install the app</button>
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
<section className={"\x66ixed \x69nset-x-3 \x62ottom-3 \x7a-40 \x6dx-auto \x6dax-w-md \x72ounded-2xl \x62order \x62order-border \x62g-card \x70-4 \x74ext-card-foreground \x73hadow-xl \x73m:\x69nset-x-auto \x73m:\x62ottom-4 \x73m:\x6ceft-4 \x73m:\x6dx-0"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} data-testid="install-banner" aria-label="Install Affordables Lite">
  <div className={"\x66lex \x69tems-start \x67ap-3"}>
    <img src="/site-assets/7ab147e4418f11a9.png" alt="" width="48" height="48" className={"\x68-12 \x77-12 \x73hrink-0 \x72ounded-xl"} />
    <div className={"\x6din-w-0 \x66lex-1"}>
      <h2 className={"\x74ext-sm \x66ont-semibold"}>Install Affordables Lite</h2>
      <p className={"\x6dt-1 \x74ext-xs \x74ext-muted-foreground"}>Open the shop from your home screen in one tap, full screen.</p>
      <div className={"\x6dt-3 \x66lex \x66lex-wrap \x69tems-center \x67ap-2"}><button type="button" className={"\x72ounded-full \x62g-primary \x70x-4 \x70y-1.\x35 \x74ext-sm \x66ont-semibold \x74ext-primary-foreground \x73hadow-sm \x68over:\x62g-primary/\x390 \x64isabled:\x6fpacity-60"}>Install</button> <button type="button" className={"\x72ounded-full \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x74ext-muted-foreground \x68over:\x62g-muted"}>Not now</button> <button type="button" className={"\x6ds-auto \x74ext-xs \x74ext-muted-foreground \x75nderline \x68over:\x74ext-foreground"}>Don't ask again</button></div>
    </div>
    <button type="button" aria-label="Close" className={"\x2dme-1 \x2dmt-1 \x72ounded-full \x70-1 \x74ext-muted-foreground \x68over:\x62g-muted \x68over:\x74ext-foreground"}>
      <svg className={"\x68-4 \x77-4"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  </div>
</section>
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Frequently Asked Questions — Affordables</div>
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} />
<div className={"\x66lex \x6din-h-screen \x66lex-col \x62g-white \x64ark:\x62g-stone-950"}>
  <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"\x68-10 \x77-auto"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="#">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"\x68idden \x69tems-center \x73pace-x-4 \x6dd:\x66lex"}><button type="button" aria-label="Search" title="Search (Ctrl+K)" className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"\x72ounded-full \x70-2 \x68over:\x62g-white/\x315 \x72elative \x74ransition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-white"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x73ize-9 group \x62g-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x72ounded-full \x70-2 \x74ext-white \x68over:\x62g-white/\x315 \x74ransition-colors"} type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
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
          <h1 className={"section-heading \x6db-4 \x74ext-4xl"}>Frequently Asked Questions</h1>
          <p className={"\x6dx-auto \x6dax-w-2xl \x74ext-lg \x74ext-muted-foreground"}>Find quick answers to common questions about our products, services, and eyecare.</p>
        </div>
        <div className={"\x6dx-auto \x6db-10 \x6dax-w-3xl"}>
          <div className={"\x72elative"}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-search \x61bsolute \x74op-1/\x32 \x6ceft-3 \x68-5 \x77-5 \x2dtranslate-y-1/\x32 \x74ext-muted-foreground"}>
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x70l-10"} type="text" placeholder="Search for answers..." />
          </div>
        </div>
        <div className={"\x6dx-auto \x67rid \x6dax-w-6xl \x67rid-cols-1 \x67ap-8 \x6dd:\x67rid-cols-12"}>
          <div className={"\x6dd:\x63ol-span-8"}>
            <div className={"\x6db-6 \x77-full"} id="bits-s2" data-orientation="horizontal">
              <div className={"\x69tems-center \x6austify-center \x72ounded-md \x62g-muted \x70-1 \x74ext-muted-foreground \x6db-6 \x67rid \x68-auto \x67rid-cols-2 \x67ap-2 \x6dd:\x67rid-cols-5"} id="bits-s3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
                <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" data-site-import-carousel-tab="0-0">All</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s5" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-1">General</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s6" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-2">Prescription</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s7" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-3">Lenses</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s8" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-4">Frames</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s9" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-5">Ordering</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s10" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-6">Shipping</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s11" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-7">Care</button>
                <button className={"\x69nline-flex \x69tems-center \x6austify-center \x72ounded-sm \x70x-3 \x70y-1.\x35 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x62order \x62order-gray-300"} id="bits-s12" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" data-site-import-carousel-tab="0-8">Warranty</button>
              </div>
            </div>
            <div className={"\x77-full"} id="bits-s13">
              <div className={"\x62order-b"} id="bits-s14" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s15" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s16" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What are the different types of prescription lenses available?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s17" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>We offer several types of prescription lenses to suit different vision needs: single vision lenses (for one visual distance), bifocal lenses (with two distinct viewing areas for near and far vision), and progressive lenses (multifocal lenses without visible lines, providing smooth transition between different visual distances). The right type depends on your specific prescription and lifestyle needs.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-eyehealth">Test Article Eyehealth <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s18" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s19" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s20" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What's the difference between progressive and bifocal lenses?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s21" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Bifocal lenses have two distinct areas with a visible line separating them - typically the upper portion for distance viewing and the lower portion for near vision. Progressive lenses provide correction for near, intermediate, and distance vision without visible lines, offering a more gradual transition between the different prescriptions. Progressive lenses typically look more aesthetically pleasing but may require an adjustment period.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-eyehealth">Test Article Eyehealth <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s22" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s23" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s24" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>How do I understand eyeglass frame measurements?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s25" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Frame measurements are typically represented by three numbers, such as 52-18-140. The first number (52) represents the lens width in millimeters. The second number (18) indicates the bridge width, or the distance between the lenses. The third number (140) shows the temple length, measuring from the hinge to the tip that goes behind your ear. Finding frames with measurements that complement your face size is key to comfortable, properly fitting eyewear.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-fitguide">Test Article Fitguide <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s26" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s27" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s28" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>How do I choose frames that match my face shape?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s29" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Different frame styles complement different face shapes. For round faces, angular or rectangular frames add definition. For square faces, rounded-sm frames soften angles. Oval faces can wear most styles. Heart-shaped faces look great with frames wider at the bottom or rimless styles. Diamond faces suit cat-eye or oval frames. The key is to create balance by choosing frames that contrast with your face shape.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-caretips">Test Article Caretips <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s30" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s31" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s32" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>Why are some lenses thicker than others?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s33" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Lens thickness depends primarily on three factors: your prescription strength, the lens material/index, and the frame size/shape. Stronger prescriptions (especially for nearsightedness) naturally require thicker lenses. Higher-index materials can create thinner lenses for the same prescription. Larger frames or frames with edges far from the center will result in thicker edges for minus prescriptions. We offer various lens indexes from 1.50 to 1.74 to accommodate different prescription strengths.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-lensguide">Test Article Lensguide <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s34" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s35" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s36" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What are high-index lenses and who should use them?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s37" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>High-index lenses are made from materials that bend light more efficiently, allowing them to be thinner and lighter than standard lenses with the same prescription. They're recommended for moderate to strong prescriptions (typically +/-2.50 and above). While they cost more than standard lenses, high-index lenses provide better aesthetics, reduced weight for comfort, and less visual distortion at the edges. We offer indexes of 1.61, 1.67, and 1.74 for increasingly stronger prescriptions.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-lensguide">Test Article Lensguide <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s38" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s39" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s40" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>Do I need blue light filtering lenses?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s41" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Blue light filtering lenses may be beneficial if you spend significant time looking at digital screens. They filter a portion of the blue light emitted by screens, which may help reduce digital eye strain and potentially improve sleep patterns. Consider blue light filtering if you experience eye fatigue, have trouble sleeping after screen use, or spend more than 4 hours daily with digital devices. We offer this as an optional coating on all lens types.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-faceshape">Test Article Faceshape <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s42" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s43" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s44" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>How can I reduce eye strain when using digital devices?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s45" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>To reduce digital eye strain, follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Additionally, position your screen at arm's length and slightly below eye level, adjust screen brightness to match your surroundings, use proper lighting to minimize glare, and consider blue light filtering lenses. It's also important to maintain proper hydration and remember to blink regularly, as screen use can reduce blinking and cause dry eyes.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-faceshape">Test Article Faceshape <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s46" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s47" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s48" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>What's the best way to clean my glasses?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s49" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>The best way to clean your glasses is to first rinse them under lukewarm water to remove debris, then apply a drop of mild dish soap to your fingertips and gently clean all surfaces of the lenses and frames. Rinse thoroughly to remove all soap, then dry with a clean, lint-free cloth (microfiber is ideal). Avoid dry-cleaning your lenses, using household cleaners, hot water, paper products, or tissues, all of which can damage your lenses or their coatings.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-framesize">Test Article Framesize <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x62order-b"} id="bits-s50" data-state="closed" data-accordion-item="">
                <div className={"\x66lex"} id="bits-s51" role="heading" aria-level={3} data-state="closed">
                  <button type="button" className={"\x66lex \x66lex-1 \x69tems-center \x6austify-between \x70y-4 \x66ont-medium \x74ransition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 \x74ext-left \x64ark:\x74ext-gray-300"} id="bits-s52" aria-expanded="false" aria-disabled="false" data-state="closed" tabIndex={0}>Can scratched lenses be repaired?{" "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-chevron-down \x73ize-4 \x73hrink-0 \x74ransition-transform \x64uration-200"}><path d="m6 9 6 6 6-6" /></svg></button>
                </div>
                <div className={"\x6fverflow-hidden \x74ext-sm \x74ransition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-s53" data-state="closed" style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} hidden>
                  <div className={"\x70t-0 \x70b-4"}>
                    <div className={"\x70b-2"}>
                      <div className={"prose prose-sm \x6db-4 \x6dax-w-none \x74ext-muted-foreground dark:prose-invert"}>
                        <p>Unfortunately, once lenses are scratched, they cannot be truly repaired. Minor surface scratches might be temporarily less visible using commercial products containing wax or polish, but these are only cosmetic fixes. For significant scratches that affect vision, lens replacement is necessary. To prevent scratches, always store glasses in a hard case when not wearing them, clean them properly, and avoid placing them lens-down on any surface.</p>
                      </div>
                      <div className={"\x6dt-4"}>
                        <p className={"\x74ext-sm \x66ont-medium \x64ark:\x74ext-muted-foreground"}>Learn more in our detailed resources:</p>
                        <ul className={"\x6dt-2 \x73pace-y-1"}>
                          <li>
                            <a className={"\x69nline-flex \x69tems-center \x74ext-sm \x74ext-primary \x68over:\x75nderline \x64ark:\x74ext-muted-foreground"} href="/resources/test-article-framesize">Test Article Framesize <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-external-link \x6dl-1 \x68-3 \x77-3"}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x6dd:\x63ol-span-4"}>
            <div className={"\x72ounded-lg \x62g-muted \x70-6"}>
              <h3 className={"\x6db-4 \x66lex \x69tems-center \x74ext-lg \x66ont-semibold \x64ark:\x74ext-gray-300"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-book-open \x6dr-2 \x68-5 \x77-5"}><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg> Related Resources</h3>
              <div className={"\x73pace-y-4"}>
                <div className={"group"}>
                  <a href="/resources/test-article-eyehealth">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Eyehealth</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about eyehealth.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-fitguide">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Fitguide</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about fitguide.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-caretips">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Caretips</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about caretips.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-lensguide">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Lensguide</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about lensguide.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-faceshape">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Faceshape</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about faceshape.</p>
                  </a>
                </div>
                <div className={"group"}>
                  <a href="/resources/test-article-framesize">
                    <h4 className={"\x66ont-medium \x74ransition-colors \x67roup-hover:\x74ext-primary \x64ark:\x74ext-gray-300"}>Test Article Framesize</h4>
                    <p className={"\x6dt-1 \x6cine-clamp-2 \x74ext-sm \x74ext-muted-foreground"}>A short test article about framesize.</p>
                  </a>
                </div>
                <div className={"\x70t-2"}>
                  <a href="/resources">
                    <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-8 \x67ap-1.\x35 \x72ounded-md \x70x-3 \x68as-[>\x73vg]:\x70x-2.\x35 \x77-full"} type="button">{" "}View All Resources</button>
                  </a>
                </div>
              </div>
            </div>
            <div className={"\x6dt-6 \x72ounded-lg \x62g-primary/\x35 \x70-6"}>
              <h3 className={"\x6db-2 \x74ext-lg \x66ont-semibold"}>Still have questions?</h3>
              <p className={"\x6db-4 \x74ext-muted-foreground"}>Our customer service team is ready to help you with any questions or concerns.</p>
              <a href="/contact-us">
                <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="button">{" "}Contact Us</button>
              </a>
            </div>
          </div>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">FAQ</a>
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
              <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 2) % 2); }} type="button" className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"}>Install the app</button>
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
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Frequently Asked Questions — Affordables</div>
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
