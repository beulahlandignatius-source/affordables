import type { MouseEvent as ImportedMouseEvent } from "react";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/reviews.css?raw";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [{"title": "Customer Reviews — Affordables"}, {"name": "description", "content": "Ordering was simple and the delivery updates were helpful."}, {"property": "og:title", "content": "Customer Reviews — Affordables"}, {"property": "og:description", "content": "Ordering was simple and the delivery updates were helpful."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const { menuOpen, onMenuToggle, onSearch, onHelp, overlay, closeOverlay } = useImportedChrome();
  const [installOpen, setInstallOpen] = useState(false);
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const [activeSlide2, setActiveSlide2] = useState(1);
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
  <div data-website-chrome="" className={"\x72elative \x6dt-20 \x2dmb-15 \x62g-primary \x70x-4 \x70y-2 \x74ext-primary-foreground"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-center \x67ap-4 \x74ext-center \x74ext-sm \x66ont-medium \x73m:\x74ext-base"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-megaphone \x68idden \x68-5 \x77-5 \x73m:\x62lock"}><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /><path d="M8 6v8" /></svg> <span>5% off everything this season Use code <strong className={"\x6dx-1 \x72ounded \x62g-white/\x320 \x70x-1.\x35 \x70y-0.\x35 \x66ont-black \x74racking-wider \x75ppercase"}>TESTPROMO</strong> for
        5% off!</span> <a className={"\x6dl-2 \x75nderline \x68over:\x74ext-white/\x380"} href="/promotions">Details</a></div>
    <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(index => (index + 1 + 4) % 4); }} className={"\x61bsolute \x74op-1/\x32 \x72ight-2 \x2dtranslate-y-1/\x32 \x72ounded-full \x70-1 \x68over:\x62g-white/\x310"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-x \x68-4 \x77-4"}>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </div>
  <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={menuOpen ? { height: "560px", backgroundColor: "transparent" } : { height: "80px" }} data-import-menu-open={menuOpen ? "true" : undefined} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
        <picture>
          <source type="image/avif" srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" />
          <source type="image/webp" srcSet="/site-assets/b74577a7185781b7.webp 450w" />
          <img className={"\x68-10 \x77-auto"} alt="AffordablesGH Logo" width="450" height="149" src="/site-assets/abf5dda42406b644.png" />
        </picture>
      </a>
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/virtual-try-on">Virtual try-on</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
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
    <div className={"\x68idden"}>[object Object]
      </div>
    <div className={"\x63ontainer \x6dx-auto \x6dax-w-4xl \x70x-4 \x70y-8"}>
      <section className={"\x6db-8 \x72ounded-lg \x62g-gray-50 \x70-6"}>
        <div className={"\x67rid \x67ap-6 \x6dd:\x67rid-cols-2"}>
          <div className={"\x66lex \x66lex-col \x69tems-center \x6austify-center \x74ext-center"}>
            <div className={"\x66lex \x66lex-col \x67ap-6 \x72ounded-lg \x62g-gray-50 \x70-6"}>
              <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                <div className={"\x74ext-3xl \x66ont-bold"}>4.0</div>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <div className={"\x74ext-sm \x74ext-gray-500"}>1
        review</div>
              </div>
              <div className={"\x66lex-1"}>
                <h4 className={"\x6db-3 \x74ext-sm \x66ont-medium"}>Rating Distribution</h4>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>5 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>4 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "100%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>3 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>2 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>1 star</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
              </div>
            </div>
          </div>
          <div>
            <div className={"\x66lex \x66lex-col \x67ap-2 "}>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 5 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>5 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 4 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>4 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "100%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(100%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 3 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>3 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 2 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>2 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 1 star"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>1 star</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
            </div>
          </div>
        </div>
      </section>
      <div className={"\x6db-6 \x66lex \x69tems-center \x6austify-between"}>
        <h2 className={"\x74ext-xl \x66ont-semibold"}>Customer Reviews</h2>
        <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button"> Write a Review</button>
      </div>
      <div className={"\x6db-6 \x66lex \x66lex-wrap \x69tems-center \x67ap-4"}>
        <div className={"\x66lex \x69tems-center \x67ap-2"}>
          <label className={"\x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x74ext-sm \x74ext-gray-500"} id="bits-c10">Sort by:</label>
          <div className={"bb-custom-select-container bb-customSelect"}>
            <span className={"bb-custom-select-opener"} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-05tBu-panel" aria-activedescendant="bb-customSelect-05tBu-selectedOption" tabIndex={0}>
              <span>Newest First</span>
            </span>
            <select className={"\x72ounded-md \x62order \x62order-gray-300 \x70x-3 \x70y-1.\x35 \x74ext-sm"} tabIndex={-1} defaultValue="newest">
              <option value="newest">Newest First</option>
              <option value="highest_rated">Highest Rated</option>
              <option value="most_helpful">Most Helpful</option>
            </select>
            <div id="bb-customSelect-05tBu-panel" className={"bb-custom-select-panel"} role="listbox">
              <div className={"bb-custom-select-option bb-is-selected bb-has-focus"} role="option" id="bb-customSelect-05tBu-selectedOption">Newest First</div>
              <div className={"bb-custom-select-option"} role="option">Highest Rated</div>
              <div className={"bb-custom-select-option"} role="option">Most Helpful</div>
            </div>
          </div>
        </div>
        <form className={"\x66lex \x69tems-center \x67ap-2"}>
          <input className={"\x66lex \x68-10 \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x77-48"} type="search" placeholder="Search reviews..." {...({ enterkeyhint: "search" } as any)} />
          <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-8 \x67ap-1.\x35 \x72ounded-md \x70x-3 \x68as-[>\x73vg]:\x70x-2.\x35"} type="submit"> Search</button>
        </form>
      </div>
      <div className={"\x68idden"}>[object Object]
      [object Object]</div>
      <div className={"\x73pace-y-4"}>
        <article className={"\x62order-b \x70b-6"}>
          <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between"}>
            <div>
              <div className={"\x6db-1 \x66lex \x69tems-center \x67ap-2"}>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(index => (index + -1 + 4) % 4); }} type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <span className={"\x66ont-medium"}>Easy to order from</span>
              </div>
              <div className={"\x66lex \x69tems-center \x67ap-2 \x74ext-sm \x74ext-gray-500"}>
                <span>Test C.</span>
              </div>
            </div>
            <div className={"\x66lex \x69tems-center \x67ap-2"}>
              <span className={"\x74ext-sm \x74ext-gray-500"}>Oct 12, 2026</span>
            </div>
          </div>
          <div className={"\x6db-3"}>
            <p className={"\x77hitespace-pre-wrap"}>Ordering was simple and the delivery updates were helpful.</p>
          </div>
          <div className={"\x66lex \x69tems-center \x6austify-between \x67ap-2"}>
            <div role="group" aria-label="Helpfulness voting" className={"\x66lex \x69tems-center \x67ap-4"}><span className={"\x74ext-sm \x74ext-gray-500"}>Was this review helpful?</span> <button type="button" aria-label="Mark as helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-up \x68-4 \x77-4"}><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button type="button" aria-label="Mark as not helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-down \x68-4 \x77-4"}><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline \x67ap-1.\x35 \x72ounded-md \x68as-[>\x73vg]:\x70x-2.\x35 \x68-auto \x70x-0 \x70y-0 \x66ont-normal \x74ext-muted-foreground"} type="button"> Report</button>
          </div>
        </article>
      </div>
      <div className={"\x6dt-8"} />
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
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/virtual-try-on">Virtual Try-On</a>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Customer Reviews</a>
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
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Customer Reviews — Affordables</div>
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
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/virtual-try-on">Virtual try-on</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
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
    <div className={"\x68idden"}>[object Object]
      </div>
    <div className={"\x63ontainer \x6dx-auto \x6dax-w-4xl \x70x-4 \x70y-8"}>
      <section className={"\x6db-8 \x72ounded-lg \x62g-gray-50 \x70-6"}>
        <div className={"\x67rid \x67ap-6 \x6dd:\x67rid-cols-2"}>
          <div className={"\x66lex \x66lex-col \x69tems-center \x6austify-center \x74ext-center"}>
            <div className={"\x66lex \x66lex-col \x67ap-6 \x72ounded-lg \x62g-gray-50 \x70-6"}>
              <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                <div className={"\x74ext-3xl \x66ont-bold"}>4.0</div>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <div className={"\x74ext-sm \x74ext-gray-500"}>1
        review</div>
              </div>
              <div className={"\x66lex-1"}>
                <h4 className={"\x6db-3 \x74ext-sm \x66ont-medium"}>Rating Distribution</h4>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>5 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>4 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "100%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>3 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>2 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>1 star</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
              </div>
            </div>
          </div>
          <div>
            <div className={"\x66lex \x66lex-col \x67ap-2 "}>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 5 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>5 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 4 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>4 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "100%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(100%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 3 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>3 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 2 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>2 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 1 star"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>1 star</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
            </div>
          </div>
        </div>
      </section>
      <div className={"\x6db-6 \x66lex \x69tems-center \x6austify-between"}>
        <h2 className={"\x74ext-xl \x66ont-semibold"}>Customer Reviews</h2>
        <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button"> Write a Review</button>
      </div>
      <div className={"\x6db-6 \x66lex \x66lex-wrap \x69tems-center \x67ap-4"}>
        <div className={"\x66lex \x69tems-center \x67ap-2"}>
          <label className={"\x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x74ext-sm \x74ext-gray-500"} id="bits-c10">Sort by:</label>
          <div className={"bb-custom-select-container bb-customSelect"}>
            <span className={"bb-custom-select-opener"} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-05tBu-panel" aria-activedescendant="bb-customSelect-05tBu-selectedOption" tabIndex={0}>
              <span>Newest First</span>
            </span>
            <select className={"\x72ounded-md \x62order \x62order-gray-300 \x70x-3 \x70y-1.\x35 \x74ext-sm"} tabIndex={-1} defaultValue="newest">
              <option value="newest">Newest First</option>
              <option value="highest_rated">Highest Rated</option>
              <option value="most_helpful">Most Helpful</option>
            </select>
            <div id="bb-customSelect-05tBu-panel" className={"bb-custom-select-panel"} role="listbox">
              <div className={"bb-custom-select-option bb-is-selected bb-has-focus"} role="option" id="bb-customSelect-05tBu-selectedOption">Newest First</div>
              <div className={"bb-custom-select-option"} role="option">Highest Rated</div>
              <div className={"bb-custom-select-option"} role="option">Most Helpful</div>
            </div>
          </div>
        </div>
        <form className={"\x66lex \x69tems-center \x67ap-2"}>
          <input className={"\x66lex \x68-10 \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x77-48"} type="search" placeholder="Search reviews..." {...({ enterkeyhint: "search" } as any)} />
          <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-8 \x67ap-1.\x35 \x72ounded-md \x70x-3 \x68as-[>\x73vg]:\x70x-2.\x35"} type="submit"> Search</button>
        </form>
      </div>
      <div className={"\x68idden"}>[object Object]
      [object Object]</div>
      <div className={"\x73pace-y-4"}>
        <article className={"\x62order-b \x70b-6"}>
          <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between"}>
            <div>
              <div className={"\x6db-1 \x66lex \x69tems-center \x67ap-2"}>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(index => (index + -1 + 4) % 4); }} type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <span className={"\x66ont-medium"}>Easy to order from</span>
              </div>
              <div className={"\x66lex \x69tems-center \x67ap-2 \x74ext-sm \x74ext-gray-500"}>
                <span>Test C.</span>
              </div>
            </div>
            <div className={"\x66lex \x69tems-center \x67ap-2"}>
              <span className={"\x74ext-sm \x74ext-gray-500"}>Oct 12, 2026</span>
            </div>
          </div>
          <div className={"\x6db-3"}>
            <p className={"\x77hitespace-pre-wrap"}>Ordering was simple and the delivery updates were helpful.</p>
          </div>
          <div className={"\x66lex \x69tems-center \x6austify-between \x67ap-2"}>
            <div role="group" aria-label="Helpfulness voting" className={"\x66lex \x69tems-center \x67ap-4"} data-site-import-carousel-root="1"><span className={"\x74ext-sm \x74ext-gray-500"}>Was this review helpful?</span> <button type="button" aria-label="Mark as helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-up \x68-4 \x77-4"}><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button type="button" aria-label="Mark as not helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-down \x68-4 \x77-4"}><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline \x67ap-1.\x35 \x72ounded-md \x68as-[>\x73vg]:\x70x-2.\x35 \x68-auto \x70x-0 \x70y-0 \x66ont-normal \x74ext-muted-foreground"} type="button"> Report</button>
          </div>
        </article>
      </div>
      <div className={"\x6dt-8"} />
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
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/virtual-try-on">Virtual Try-On</a>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Customer Reviews</a>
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
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Customer Reviews — Affordables</div>
</Fragment>}
{activeSlide2 === 2 && <Fragment key={2}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"}>
  <ol tabIndex={-1} dir="ltr" className={"toaster group svelte-nbs0zk"} data-sonner-toaster="true" data-sonner-theme="light" data-y-position="top" data-x-position="right" style={{ "--front-toast-height": "53.5px", "--width": "356px", "--gap": "14px", "--offset-top": "24px", "--offset-right": "24px", "--offset-bottom": "24px", "--offset-left": "24px", "--mobile-offset-top": "16px", "--mobile-offset-right": "16px", "--mobile-offset-bottom": "16px", "--mobile-offset-left": "16px" } as CSSProperties}>
    <li data-sonner-toast="" tabIndex={0} className={"group toast \x67roup-[.\x74oaster]:\x62g-background \x67roup-[.\x74oaster]:\x74ext-foreground \x67roup-[.\x74oaster]:\x62order-border \x67roup-[.\x74oaster]:\x73hadow-lg"} data-rich-colors="true" data-styled="true" data-mounted="true" data-y-position="top" data-x-position="right" data-front="true" data-swiping="false" data-type="error" data-swipe-out="false" data-expanded="false" style={{ "--index": "0", "--toasts-before": "0", "--z-index": "2", "--offset": "0px", "--initial-height": "53.5px" } as CSSProperties}>
      <button data-close-button="" aria-label="Close toast" data-disabled="false">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <div data-icon="">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" height="20" width="20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      </div>
      <div data-content="">
        <div data-title="">
          <div>Failed to record vote. Please try again.</div>
        </div>
      </div>
    </li>
    <li data-sonner-toast="" tabIndex={0} className={"group toast \x67roup-[.\x74oaster]:\x62g-background \x67roup-[.\x74oaster]:\x74ext-foreground \x67roup-[.\x74oaster]:\x62order-border \x67roup-[.\x74oaster]:\x73hadow-lg"} data-rich-colors="true" data-styled="true" data-mounted="true" data-y-position="top" data-x-position="right" data-front="false" data-swiping="false" data-type="error" data-swipe-out="false" data-expanded="false" style={{ "--index": "1", "--toasts-before": "1", "--z-index": "1", "--offset": "68px", "--initial-height": "54px" } as CSSProperties}>
      <button data-close-button="" aria-label="Close toast" data-disabled="false">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <div data-icon="">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" height="20" width="20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      </div>
      <div data-content="">
        <div data-title="">
          <div>Failed to record vote. Please try again.</div>
        </div>
      </div>
    </li>
  </ol>
</section>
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
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/virtual-try-on">Virtual try-on</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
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
    <div className={"\x68idden"}>[object Object]
      </div>
    <div className={"\x63ontainer \x6dx-auto \x6dax-w-4xl \x70x-4 \x70y-8"}>
      <section className={"\x6db-8 \x72ounded-lg \x62g-gray-50 \x70-6"}>
        <div className={"\x67rid \x67ap-6 \x6dd:\x67rid-cols-2"}>
          <div className={"\x66lex \x66lex-col \x69tems-center \x6austify-center \x74ext-center"}>
            <div className={"\x66lex \x66lex-col \x67ap-6 \x72ounded-lg \x62g-gray-50 \x70-6"}>
              <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                <div className={"\x74ext-3xl \x66ont-bold"}>4.0</div>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <div className={"\x74ext-sm \x74ext-gray-500"}>1
        review</div>
              </div>
              <div className={"\x66lex-1"}>
                <h4 className={"\x6db-3 \x74ext-sm \x66ont-medium"}>Rating Distribution</h4>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>5 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>4 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "100%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>3 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>2 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>1 star</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
              </div>
            </div>
          </div>
          <div>
            <div className={"\x66lex \x66lex-col \x67ap-2 "}>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 5 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>5 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 4 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>4 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "100%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(100%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 3 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>3 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 2 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>2 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 1 star"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>1 star</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
            </div>
          </div>
        </div>
      </section>
      <div className={"\x6db-6 \x66lex \x69tems-center \x6austify-between"}>
        <h2 className={"\x74ext-xl \x66ont-semibold"}>Customer Reviews</h2>
        <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button"> Write a Review</button>
      </div>
      <div className={"\x6db-6 \x66lex \x66lex-wrap \x69tems-center \x67ap-4"}>
        <div className={"\x66lex \x69tems-center \x67ap-2"}>
          <label className={"\x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x74ext-sm \x74ext-gray-500"} id="bits-c10">Sort by:</label>
          <div className={"bb-custom-select-container bb-customSelect"}>
            <span className={"bb-custom-select-opener"} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-05tBu-panel" aria-activedescendant="bb-customSelect-05tBu-selectedOption" tabIndex={0}>
              <span>Newest First</span>
            </span>
            <select className={"\x72ounded-md \x62order \x62order-gray-300 \x70x-3 \x70y-1.\x35 \x74ext-sm"} tabIndex={-1} defaultValue="newest">
              <option value="newest">Newest First</option>
              <option value="highest_rated">Highest Rated</option>
              <option value="most_helpful">Most Helpful</option>
            </select>
            <div id="bb-customSelect-05tBu-panel" className={"bb-custom-select-panel"} role="listbox">
              <div className={"bb-custom-select-option bb-is-selected bb-has-focus"} role="option" id="bb-customSelect-05tBu-selectedOption">Newest First</div>
              <div className={"bb-custom-select-option"} role="option">Highest Rated</div>
              <div className={"bb-custom-select-option"} role="option">Most Helpful</div>
            </div>
          </div>
        </div>
        <form className={"\x66lex \x69tems-center \x67ap-2"}>
          <input className={"\x66lex \x68-10 \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x77-48"} type="search" placeholder="Search reviews..." {...({ enterkeyhint: "search" } as any)} />
          <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-8 \x67ap-1.\x35 \x72ounded-md \x70x-3 \x68as-[>\x73vg]:\x70x-2.\x35"} type="submit"> Search</button>
        </form>
      </div>
      <div className={"\x68idden"}>[object Object]
      [object Object]</div>
      <div className={"\x73pace-y-4"}>
        <article className={"\x62order-b \x70b-6"}>
          <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between"}>
            <div>
              <div className={"\x6db-1 \x66lex \x69tems-center \x67ap-2"}>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(index => (index + -1 + 4) % 4); }} type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <span className={"\x66ont-medium"}>Easy to order from</span>
              </div>
              <div className={"\x66lex \x69tems-center \x67ap-2 \x74ext-sm \x74ext-gray-500"}>
                <span>Test C.</span>
              </div>
            </div>
            <div className={"\x66lex \x69tems-center \x67ap-2"}>
              <span className={"\x74ext-sm \x74ext-gray-500"}>Oct 12, 2026</span>
            </div>
          </div>
          <div className={"\x6db-3"}>
            <p className={"\x77hitespace-pre-wrap"}>Ordering was simple and the delivery updates were helpful.</p>
          </div>
          <div className={"\x66lex \x69tems-center \x6austify-between \x67ap-2"}>
            <div role="group" aria-label="Helpfulness voting" className={"\x66lex \x69tems-center \x67ap-4"} data-site-import-carousel-root="1"><span className={"\x74ext-sm \x74ext-gray-500"}>Was this review helpful?</span> <button type="button" aria-label="Mark as helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-up \x68-4 \x77-4"}><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button type="button" aria-label="Mark as not helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-down \x68-4 \x77-4"}><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline \x67ap-1.\x35 \x72ounded-md \x68as-[>\x73vg]:\x70x-2.\x35 \x68-auto \x70x-0 \x70y-0 \x66ont-normal \x74ext-muted-foreground"} type="button"> Report</button>
          </div>
        </article>
      </div>
      <div className={"\x6dt-8"} />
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
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/virtual-try-on">Virtual Try-On</a>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Customer Reviews</a>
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
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Customer Reviews — Affordables</div>
</Fragment>}
{activeSlide2 === 3 && <Fragment key={3}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"}>
  <ol tabIndex={-1} dir="ltr" className={"toaster group svelte-nbs0zk"} data-sonner-toaster="true" data-sonner-theme="light" data-y-position="top" data-x-position="right" style={{ "--front-toast-height": "54px", "--width": "356px", "--gap": "14px", "--offset-top": "24px", "--offset-right": "24px", "--offset-bottom": "24px", "--offset-left": "24px", "--mobile-offset-top": "16px", "--mobile-offset-right": "16px", "--mobile-offset-bottom": "16px", "--mobile-offset-left": "16px" } as CSSProperties}>
    <li data-sonner-toast="" tabIndex={0} className={"group toast \x67roup-[.\x74oaster]:\x62g-background \x67roup-[.\x74oaster]:\x74ext-foreground \x67roup-[.\x74oaster]:\x62order-border \x67roup-[.\x74oaster]:\x73hadow-lg"} data-rich-colors="true" data-styled="true" data-mounted="true" data-y-position="top" data-x-position="right" data-front="true" data-swiping="false" data-type="error" data-swipe-out="false" data-expanded="false" style={{ "--index": "0", "--toasts-before": "0", "--z-index": "2", "--offset": "0px", "--initial-height": "54px" } as CSSProperties}>
      <button data-close-button="" aria-label="Close toast" data-disabled="false">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <div data-icon="">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" height="20" width="20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      </div>
      <div data-content="">
        <div data-title="">
          <div>Failed to record vote. Please try again.</div>
        </div>
      </div>
    </li>
    <li data-sonner-toast="" tabIndex={0} className={"group toast \x67roup-[.\x74oaster]:\x62g-background \x67roup-[.\x74oaster]:\x74ext-foreground \x67roup-[.\x74oaster]:\x62order-border \x67roup-[.\x74oaster]:\x73hadow-lg"} data-rich-colors="true" data-styled="true" data-mounted="true" data-y-position="top" data-x-position="right" data-front="false" data-swiping="false" data-type="error" data-swipe-out="false" data-expanded="false" style={{ "--index": "1", "--toasts-before": "1", "--z-index": "1", "--offset": "68px", "--initial-height": "54px" } as CSSProperties}>
      <button data-close-button="" aria-label="Close toast" data-disabled="false">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <div data-icon="">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" height="20" width="20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      </div>
      <div data-content="">
        <div data-title="">
          <div>Failed to record vote. Please try again.</div>
        </div>
      </div>
    </li>
  </ol>
</section>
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
      <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/virtual-try-on">Virtual try-on</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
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
    <div className={"\x68idden"}>[object Object]
      </div>
    <div className={"\x63ontainer \x6dx-auto \x6dax-w-4xl \x70x-4 \x70y-8"}>
      <section className={"\x6db-8 \x72ounded-lg \x62g-gray-50 \x70-6"}>
        <div className={"\x67rid \x67ap-6 \x6dd:\x67rid-cols-2"}>
          <div className={"\x66lex \x66lex-col \x69tems-center \x6austify-center \x74ext-center"}>
            <div className={"\x66lex \x66lex-col \x67ap-6 \x72ounded-lg \x62g-gray-50 \x70-6"}>
              <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                <div className={"\x74ext-3xl \x66ont-bold"}>4.0</div>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-5 \x77-5 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <div className={"\x74ext-sm \x74ext-gray-500"}>1
        review</div>
              </div>
              <div className={"\x66lex-1"}>
                <h4 className={"\x6db-3 \x74ext-sm \x66ont-medium"}>Rating Distribution</h4>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>5 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>4 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "100%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>3 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>2 stars</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
                <button type="button" className={"\x6db-2 \x66lex \x77-full \x69tems-center \x74ext-left \x68over:\x6fpacity-80"}>
                  <span className={"\x77-8 \x74ext-sm \x74ext-gray-500"}>1 star</span>
                  <div className={"\x6dx-3 \x68-2 \x66lex-1 \x72ounded-full \x62g-gray-200"}>
                    <div className={"\x68-2 \x72ounded-full \x62g-[\x76ar(\x2d-primary)] \x74ransition-all"} style={{ width: "0%" }} />
                  </div>
                  <span className={"\x77-8 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>
                </button>
              </div>
            </div>
          </div>
          <div>
            <div className={"\x66lex \x66lex-col \x67ap-2 "}>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 5 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>5 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 4 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>4 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "100%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>1</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(100%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 3 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>3 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 2 stars"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>2 stars</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
              <button type="button" className={"\x66lex \x69tems-center \x67ap-3 \x74ext-left \x74ransition-opacity \x68over:\x6fpacity-80"} aria-label="Filter by 1 star"><span className={"\x77-12 \x74ext-sm \x66ont-medium \x74ext-gray-600"}>1 star</span>{" "}<div className={"\x68-2.\x35 \x66lex-1 \x72ounded-full \x62g-gray-200"}><div className={"\x68-2.\x35 \x72ounded-full \x62g-yellow-400 \x74ransition-all "} style={{ width: "0%" }} /></div>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-500"}>0</span>{" "}<span className={"\x77-10 \x74ext-right \x74ext-sm \x74ext-gray-400"}>(0%)</span></button>
            </div>
          </div>
        </div>
      </section>
      <div className={"\x6db-6 \x66lex \x69tems-center \x6austify-between"}>
        <h2 className={"\x74ext-xl \x66ont-semibold"}>Customer Reviews</h2>
        <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3"} type="button"> Write a Review</button>
      </div>
      <div className={"\x6db-6 \x66lex \x66lex-wrap \x69tems-center \x67ap-4"}>
        <div className={"\x66lex \x69tems-center \x67ap-2"}>
          <label className={"\x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x74ext-sm \x74ext-gray-500"} id="bits-c10">Sort by:</label>
          <div className={"bb-custom-select-container bb-customSelect"}>
            <span className={"bb-custom-select-opener"} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-05tBu-panel" aria-activedescendant="bb-customSelect-05tBu-selectedOption" tabIndex={0}>
              <span>Newest First</span>
            </span>
            <select className={"\x72ounded-md \x62order \x62order-gray-300 \x70x-3 \x70y-1.\x35 \x74ext-sm"} tabIndex={-1} defaultValue="newest">
              <option value="newest">Newest First</option>
              <option value="highest_rated">Highest Rated</option>
              <option value="most_helpful">Most Helpful</option>
            </select>
            <div id="bb-customSelect-05tBu-panel" className={"bb-custom-select-panel"} role="listbox">
              <div className={"bb-custom-select-option bb-is-selected bb-has-focus"} role="option" id="bb-customSelect-05tBu-selectedOption">Newest First</div>
              <div className={"bb-custom-select-option"} role="option">Highest Rated</div>
              <div className={"bb-custom-select-option"} role="option">Most Helpful</div>
            </div>
          </div>
        </div>
        <form className={"\x66lex \x69tems-center \x67ap-2"}>
          <input className={"\x66lex \x68-10 \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm \x77-48"} type="search" placeholder="Search reviews..." {...({ enterkeyhint: "search" } as any)} />
          <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-8 \x67ap-1.\x35 \x72ounded-md \x70x-3 \x68as-[>\x73vg]:\x70x-2.\x35"} type="submit"> Search</button>
        </form>
      </div>
      <div className={"\x68idden"}>[object Object]
      [object Object]</div>
      <div className={"\x73pace-y-4"}>
        <article className={"\x62order-b \x70b-6"}>
          <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between"}>
            <div>
              <div className={"\x6db-1 \x66lex \x69tems-center \x67ap-2"}>
                <div className={"\x66lex \x67ap-0.\x35"}>
                  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(index => (index + -1 + 4) % 4); }} type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                  <button type="button" disabled className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x68-4 \x77-4 \x66ill-transparent \x74ext-gray-300"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </button>
                </div>
                <span className={"\x66ont-medium"}>Easy to order from</span>
              </div>
              <div className={"\x66lex \x69tems-center \x67ap-2 \x74ext-sm \x74ext-gray-500"}>
                <span>Test C.</span>
              </div>
            </div>
            <div className={"\x66lex \x69tems-center \x67ap-2"}>
              <span className={"\x74ext-sm \x74ext-gray-500"}>Oct 12, 2026</span>
            </div>
          </div>
          <div className={"\x6db-3"}>
            <p className={"\x77hitespace-pre-wrap"}>Ordering was simple and the delivery updates were helpful.</p>
          </div>
          <div className={"\x66lex \x69tems-center \x6austify-between \x67ap-2"}>
            <div role="group" aria-label="Helpfulness voting" className={"\x66lex \x69tems-center \x67ap-4"} data-site-import-carousel-root="1"><span className={"\x74ext-sm \x74ext-gray-500"}>Was this review helpful?</span> <button type="button" aria-label="Mark as helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-up \x68-4 \x77-4"}><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button type="button" aria-label="Mark as not helpful" className={"\x69nline-flex \x6din-h-[\x344px] \x6din-w-[\x344px] \x69tems-center \x67ap-1 \x72ounded-md \x70x-2 \x70y-1 \x74ext-sm \x66ont-semibold \x74ransition-transform \x64uration-200 \x68over:\x73cale-110 \x6dd:\x6din-h-0 \x6dd:\x6din-w-0 \x74ext-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-thumbs-down \x68-4 \x77-4"}><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x77hitespace-nowrap \x74ext-sm \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline \x67ap-1.\x35 \x72ounded-md \x68as-[>\x73vg]:\x70x-2.\x35 \x68-auto \x70x-0 \x70y-0 \x66ont-normal \x74ext-muted-foreground"} type="button"> Report</button>
          </div>
        </article>
      </div>
      <div className={"\x6dt-8"} />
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
            <li>
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="/virtual-try-on">Virtual Try-On</a>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Customer Reviews</a>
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
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Customer Reviews — Affordables</div>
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

