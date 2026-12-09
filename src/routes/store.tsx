import type { CSSProperties, MouseEvent, TouchEvent } from "react";
import { useRef } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/store.css?raw";

export const Route = createFileRoute("/store")({
  head: () => ({ meta: [{ title: "Shop Eyewear — Affordables" }, { name: "description", content: "Shop frames, lenses and eyewear accessories from AffordablesGH." }, { property: "og:title", content: "Shop Eyewear — Affordables" }, { property: "og:description", content: "Shop frames, lenses and eyewear accessories from AffordablesGH." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  const [accordion, setAccordion] = useState<Record<string, boolean>>({});
  const accOpen = (id: string, initial: boolean) => accordion[id] ?? initial;
  const toggleAcc = (id: string, initial: boolean) =>
    setAccordion((prev) => (false ? { [id]: !(prev[id] ?? initial) } : { ...prev, [id]: !(prev[id] ?? initial) }));
  const { menuOpen, onMenuToggle, onSearch, onHelp, overlay, closeOverlay, promoOpen, onPromoClose } = useImportedChrome();
  return (
    <>
      <style>{capturedCSS}</style>
      <div style={{ display: "contents" }} data-site-import-carousel-root="0">
        <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
        <div className={"flex min-h-screen flex-col bg-white \x64ark:\x62g-stone-950"}>
          {promoOpen && <ImportedPromoBanner onClose={onPromoClose} />}
          <ImportedHeader menuOpen={menuOpen} onMenuToggle={onMenuToggle} onSearch={onSearch} />
          <main className="grow" data-app-page-main="">
            <div className="grow pt-20">
              <div className={"relative mb-8 overflow-hidden \x62g-gradient-to-br \x66rom-brand-900 \x76ia-primary \x74o-brand-800 py-8"}>
                <div className={"absolute inset-0 \x62g-[\x75rl('\x64ata:\x69mage/\x73vg+\x78ml;\x62ase64,\x50HN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+\x50GRlZnM+\x50HBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+\x50HBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+\x50C9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"} />
                <div className={"absolute top-0 right-0 h-64 w-64 \x74ranslate-x-1/\x32 \x2dtranslate-y-1/\x32 rounded-full \x62g-white/\x310 \x62lur-3xl"} />
                <div className={"absolute bottom-0 left-0 h-48 w-48 \x2dtranslate-x-1/\x32 \x74ranslate-y-1/\x32 rounded-full \x62g-white/\x310 \x62lur-3xl"} />
                <div className={"relative z-10 \x63ontainer mx-auto px-6"}>
                  <div className={"flex flex-col items-center justify-between gap-6 \x6dd:\x66lex-row"}>
                    <div className={"text-center \x6dd:\x74ext-left"}>
                      <div className={"mb-3 inline-flex items-center gap-2 rounded-full \x62order \x62order-white/\x330 \x62g-white/\x320 px-4 py-1.5 \x62ackdrop-blur-sm"}>
                        <svg className="lucide-icon lucide h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="6" cy="15" r="4" />
                          <circle cx="18" cy="15" r="4" />
                          <path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
                          <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" />
                          <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />
                        </svg>
                        <span className="text-xs font-semibold tracking-wider text-white uppercase">Premium Eyewear</span>
                      </div>
                      <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">Welcome to Our Shop</h1>
                      <p className={"max-w-xl text-sm \x74ext-white/\x390 md:text-base"}>Discover your perfect style from our curated collection of premium eyewear</p>
                    </div>
                    <div className="flex items-center gap-6 md:gap-8">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white md:text-3xl">14+</div>
                        <div className={"text-xs font-medium \x74ext-white/\x380 md:text-sm"}>Products</div>
                      </div>
                      <div className={"h-12 w-px \x62g-white/\x330"} />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white md:text-3xl">3+</div>
                        <div className={"text-xs font-medium \x74ext-white/\x380 md:text-sm"}>Categories</div>
                      </div>
                      <div className={"h-12 w-px \x62g-white/\x330"} />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white md:text-3xl">1</div>
                        <div className={"text-xs font-medium \x74ext-white/\x380 md:text-sm"}>On Sale</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"\x63ontainer mx-auto px-0 pb-8 md:px-4 md:py-8"}>
                <div className="hidden min-h-30">[object Object]
            </div>
                <div className="relative px-2 md:px-0 mb-12 min-h-140 md:min-h-100 svelte-wipq0o">
                  <div className={"absolute mx-auto mb-12 w-[calc(100%-16px)] overflow-hidden rounded-3xl \x62g-gradient-to-br \x66rom-primary \x76ia-brand-700 \x74o-primary svelte-wipq0o"}>
                    <div className={"absolute inset-0 \x62g-[\x75rl('\x64ata:\x69mage/\x73vg+\x78ml;\x62ase64,\x50HN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+\x50GRlZnM+\x50HBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+\x50HBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+\x50C9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30 svelte-wipq0o"} />
                    <div className="relative z-10 grid min-h-[400px] items-center gap-8 px-12 py-12 md:grid-cols-2 md:px-20 svelte-wipq0o">
                      <div className={"\x6frder-2 \x73pace-y-3 \x6dd:\x6frder-1 svelte-wipq0o"}>
                        <div className={"inline-flex items-center gap-2 rounded-full \x62order \x62order-white/\x330 \x62g-white/\x320 px-3 py-1 \x62ackdrop-blur-sm md:px-4 md:py-2 svelte-wipq0o"} style={{ opacity: "1", transform: "translate(0px, 0px) rotateY(0deg) scale(1)" }}>
                          <svg className="lucide-icon lucide size-3 text-white md:size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                            <path d="M20 2v4" />
                            <path d="M22 4h-4" />
                            <circle cx="4" cy="20" r="2" />
                          </svg>
                          <span className="text-[11px] font-semibold text-white md:text-xs svelte-wipq0o">Featured Product</span>
                        </div>
                        <div className="svelte-wipq0o" style={{ opacity: "1", transform: "translate(0px, 0px) rotateY(0deg) scale(1)" }}>
                          <p className={"mb-1 text-sm font-medium \x74ext-white/\x380 svelte-wipq0o"} />
                          <h2 className="mb-1 text-3xl leading-tight font-bold text-white capitalize md:text-4xl svelte-wipq0o">test product featured</h2>
                          <p className={"mb-3 text-sm font-bold tracking-tight \x74ext-white/\x380 svelte-wipq0o"}>Color: Black</p>
                          <p className={"mb-4 \x6cine-clamp-2 \x74ext-white/\x390 \x66irst-letter:\x75ppercase svelte-wipq0o"}>black colored Seeded test product for checking the store pages.</p>
                        </div>
                        <div className="flex items-baseline gap-3 svelte-wipq0o" style={{ opacity: "1", transform: "translate(0px, 0px) rotateY(0deg) scale(1)" }}>
                          <span className="text-2xl font-bold text-white svelte-wipq0o">GH₵29.99</span>
                        </div>
                        <a className={"inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-primary \x73hadow-lg transition-all \x68over:\x73cale-105 \x68over:\x62g-white/\x390 \x68over:\x73hadow-xl svelte-wipq0o"} style={{ opacity: "1", transform: "translate(0px, 0px) rotateY(0deg) scale(1)" }} href="/products/test-product-featured?sku=TEST-FEATURED-01">Shop Now <svg className="lucide-icon lucide ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg></a>
                      </div>
                      <div className={"relative \x6frder-1 \x6dd:\x6frder-2 svelte-wipq0o"}>
                        <div className={"absolute inset-0 rounded-3xl \x62g-white/\x310 \x62ackdrop-blur-3xl svelte-wipq0o"} />
                        <img className="kb-in relative z-10 h-[200px] w-full rounded-2xl object-cover text-xs md:h-[300px] svelte-wipq0o" style={{ opacity: "1", transform: "scale(1) translateZ(0px)" }} src="/site-assets/1eb6aaf4b156cdd2.png" alt="Test Product Featured (color: Black)" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mb-8 px-4 md:px-0">
                  <div className={"rounded-2xl \x62order-2 \x62order-destructive/\x320 \x62g-gradient-to-r \x66rom-destructive/\x310 \x76ia-destructive/\x35 \x74o-destructive/\x310 px-6 py-3"}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-foreground">🔥 Hot Deals</h3>
                        <p className={"text-xs \x74ext-foreground/\x365 md:text-sm"}>Save up to 40% on selected items</p>
                      </div>
                      <a className={"rounded-full \x62g-destructive px-3 py-2 text-[11px] text-destructive-foreground transition-all \x68over:\x73cale-105 \x68over:\x73hadow-lg md:text-xs"} href="/promotions">View All Deals</a>
                    </div>
                  </div>
                </div>
                <div className="mb-8 px-4 md:px-0">
                  <div className="mb-8">
                    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /><path d="M15 3v18" /></svg> Product Groups</h3>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                      <button className={"\x72ounded-xl \x62order-2 \x70-4 \x74ransition-all \x62order-primary \x62g-primary/\x35 \x73hadow-md"}>
                        <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center"}>
                          <div>
                            <p className={"\x74ext-sm \x66ont-semibold \x74ext-primary"}>
                              {"All Products"}
                            </p>
                            {" "}
                            <p className={"\x6dt-1 \x74ext-xs \x74ext-muted-foreground"}>
                              {"11 products"}
                            </p>
                          </div>
                        </div>
                      </button>
                      <button className={"\x72ounded-xl \x62order-2 \x70-4 \x74ransition-all \x62order-border \x62g-background \x68over:\x62order-primary/\x350 \x68over:\x62g-muted/\x350"}>
                        <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center"}>
                          <div>
                            <p className={"\x74ext-sm \x66ont-semibold \x74ext-foreground"}>
                              {"Test Group"}
                            </p>
                            {" "}
                            <p className={"\x6dt-1 \x74ext-xs \x74ext-muted-foreground"}>
                              {"3 products"}
                            </p>
                          </div>
                        </div>
                      </button>
                      <button className={"\x72ounded-xl \x62order-2 \x70-4 \x74ransition-all \x62order-border \x62g-background \x68over:\x62order-primary/\x350 \x68over:\x62g-muted/\x350"}>
                        <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center"}>
                          <div>
                            <p className={"\x74ext-sm \x66ont-semibold \x74ext-foreground"}>
                              {"eyewear"}
                            </p>
                            {" "}
                            <p className={"\x6dt-1 \x74ext-xs \x74ext-muted-foreground"}>
                              {"1 products"}
                            </p>
                          </div>
                        </div>
                      </button>
                      <button className={"\x72ounded-xl \x62order-2 \x70-4 \x74ransition-all \x62order-border \x62g-background \x68over:\x62order-primary/\x350 \x68over:\x62g-muted/\x350"}>
                        <div className={"\x66lex \x66lex-col \x69tems-center \x67ap-2 \x74ext-center"}>
                          <div>
                            <p className={"\x74ext-sm \x66ont-semibold \x74ext-foreground"}>
                              {"Frame"}
                            </p>
                            {" "}
                            <p className={"\x6dt-1 \x74ext-xs \x74ext-muted-foreground"}>
                              {"7 products"}
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden">[object Object],[object Object],[object Object],[object Object],[object Object],[object Object],[object Object]
            [object Object]</div>
              <div className={"\x63ontainer mx-auto px-4 py-8 md:px-0"}>
                <div className={"mb-6 flex w-full items-center \x73pace-x-4 \x6dd:\x68idden"}>
                  <div className="relative grow">
                    <input className={"flex h-10 rounded-md \x62order \x62order-input \x62g-background px-3 text-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 md:text-sm w-full py-2 pr-4 pl-10"} type="text" placeholder="Search products..." />
                    <svg className={"lucide-icon lucide lucide-search absolute top-1/2 left-3 \x2dtranslate-y-1/\x32 \x74ransform text-gray-400"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m21 21-4.34-4.34" />
                      <circle cx="11" cy="11" r="8" />
                    </svg>
                  </div>
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide mr-2" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" /></svg> Filter</button>
                </div>
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-[10rem_1fr] md:gap-6">
                  <div className={"fixed inset-0 z-50 \x62g-black/\x350 transition-opacity \x6dd:\x68idden pointer-events-none opacity-0"} aria-roledescription="overlay" role="dialog" tabIndex={0}>
                    <div className={"fixed \x69nset-y-0 left-0 w-72 max-w-[80%] bg-white \x73hadow-xl transition-transform \x2dtranslate-x-full"} aria-roledescription="menu" role="dialog" tabIndex={0}>
                      <div className="flex h-full flex-col">
                        <div className={"flex items-center justify-between \x62order-b p-4"}>
                          <h2 className="flex items-center gap-2 text-lg font-semibold"><svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" /></svg> Filters</h2>
                        </div>
                        <div className="relative flex-1 px-4 py-4" style={{ position: "relative", "--bits-scroll-area-corner-height": "0px", "--bits-scroll-area-corner-width": "0px" } as CSSProperties} id="bits-c156" dir="ltr">
                          <div className={"size-full rounded-[inherit] \x72ing-ring/\x310 \x6futline-ring/\x350 transition-[color,box-shadow] \x66ocus-visible:\x72ing-4 \x66ocus-visible:\x6futline-1 \x64ark:\x72ing-ring/\x320 \x64ark:\x6futline-ring/\x340"} style={{ overflow: "hidden scroll" }} id="bits-c157" data-scroll-area-viewport="">
                            <div id="bits-5" data-scroll-area-content="">
                              <div className="w-full" id="bits-c158">
                                <div className={"\x62order-b"} id="bits-c159" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c160" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c161" aria-expanded={accOpen("bits-c161", true)} aria-disabled="false" data-state={accOpen("bits-c161", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c161", true)} tabIndex={0}>Categories{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c162" data-state={accOpen("bits-c161", true) ? "open" : "closed"} hidden={!accOpen("bits-c161", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-frames-unisex" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm font-medium text-primary" htmlFor="category-frames-unisex">Frames Unisex</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-sunglasses" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="category-sunglasses">sunglasses</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-test-category" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="category-test-category">Test Category</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c166" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c167" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c168" aria-expanded={accOpen("bits-c168", true)} aria-disabled="false" data-state={accOpen("bits-c168", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c168", true)} tabIndex={0}>Bridge Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c169" data-state={accOpen("bits-c168", true) ? "open" : "closed"} hidden={!accOpen("bits-c168", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Bridge Width-17" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Bridge Width-17">17</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Bridge Width-19" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Bridge Width-19">19</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c172" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c173" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c174" aria-expanded={accOpen("bits-c174", true)} aria-disabled="false" data-state={accOpen("bits-c174", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c174", true)} tabIndex={0}>Color{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c175" data-state={accOpen("bits-c174", true) ? "open" : "closed"} hidden={!accOpen("bits-c174", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Color-Black" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Color-Black">Black</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Color-Blue" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Color-Blue">Blue</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Color-Leopard" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Color-Leopard">Leopard</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c179" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c180" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c181" aria-expanded={accOpen("bits-c181", true)} aria-disabled="false" data-state={accOpen("bits-c181", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c181", true)} tabIndex={0}>Colour{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c182" data-state={accOpen("bits-c181", true) ? "open" : "closed"} hidden={!accOpen("bits-c181", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Colour-Black" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Colour-Black">Black</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Colour-Blue" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Colour-Blue">Blue</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c185" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c186" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c187" aria-expanded={accOpen("bits-c187", true)} aria-disabled="false" data-state={accOpen("bits-c187", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c187", true)} tabIndex={0}>Frame Shape{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c188" data-state={accOpen("bits-c187", true) ? "open" : "closed"} hidden={!accOpen("bits-c187", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Frame Shape-Round" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Frame Shape-Round">Round</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c190" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c191" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c192" aria-expanded={accOpen("bits-c192", true)} aria-disabled="false" data-state={accOpen("bits-c192", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c192", true)} tabIndex={0}>Gender{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c193" data-state={accOpen("bits-c192", true) ? "open" : "closed"} hidden={!accOpen("bits-c192", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Gender-Unisex" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Gender-Unisex">Unisex</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c195" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c196" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c197" aria-expanded={accOpen("bits-c197", true)} aria-disabled="false" data-state={accOpen("bits-c197", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c197", true)} tabIndex={0}>Lens Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c198" data-state={accOpen("bits-c197", true) ? "open" : "closed"} hidden={!accOpen("bits-c197", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Lens Width-55" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Lens Width-55">55</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Lens Width-56" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Lens Width-56">56</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c201" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c202" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c203" aria-expanded={accOpen("bits-c203", true)} aria-disabled="false" data-state={accOpen("bits-c203", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c203", true)} tabIndex={0}>Material{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c204" data-state={accOpen("bits-c203", true) ? "open" : "closed"} hidden={!accOpen("bits-c203", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Material-Pc" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Material-Pc">Pc</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c206" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c207" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c208" aria-expanded={accOpen("bits-c208", true)} aria-disabled="false" data-state={accOpen("bits-c208", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c208", true)} tabIndex={0}>Prescription  Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c209" data-state={accOpen("bits-c208", true) ? "open" : "closed"} hidden={!accOpen("bits-c208", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Prescription  Compatible-Yes" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Prescription  Compatible-Yes">Yes</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c211" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c212" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c213" aria-expanded={accOpen("bits-c213", true)} aria-disabled="false" data-state={accOpen("bits-c213", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c213", true)} tabIndex={0}>Prescription Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c214" data-state={accOpen("bits-c213", true) ? "open" : "closed"} hidden={!accOpen("bits-c213", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Prescription Compatible-Yes" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Prescription Compatible-Yes">Yes</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c216" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c217" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c218" aria-expanded={accOpen("bits-c218", true)} aria-disabled="false" data-state={accOpen("bits-c218", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c218", true)} tabIndex={0}>Size{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c219" data-state={accOpen("bits-c218", true) ? "open" : "closed"} hidden={!accOpen("bits-c218", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Size-42 18 155" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Size-42 18 155">42 18 155</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Size-47 19 135" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Size-47 19 135">47 19 135</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"\x62order-b"} id="bits-c222" data-state="open" data-accordion-item="">
                                  <div className="flex" id="bits-c223" role="heading" aria-level={3} data-state="open">
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c224" aria-expanded={accOpen("bits-c224", true)} aria-disabled="false" data-state={accOpen("bits-c224", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c224", true)} tabIndex={0}>Temple Length{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c225" data-state={accOpen("bits-c224", true) ? "open" : "closed"} hidden={!accOpen("bits-c224", true)}>
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Temple Length-138" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Temple Length-138">138</label>
                                        </div>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Temple Length-147" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6 9 17l-5-5" />
                                              </svg>
                                            </div>
                                          </button>
                                          <label className="cursor-pointer text-sm" htmlFor="facet-Temple Length-147">147</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"top-28 hidden h-fit min-h-80 w-40 shrink-0 rounded-2xl \x62order \x62order-border/\x350 \x73hadow-sm \x62ackdrop-blur-sm \x6dd:\x73ticky \x6dd:\x62lock"}>
                    <div className="flex h-full flex-col">
                      <div className={"flex items-center justify-between \x62order-b p-4"}>
                        <h2 className="flex items-center gap-2 text-lg font-semibold"><svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" /></svg> Filters</h2>
                      </div>
                      <div className="relative flex-1 px-4 py-4" style={{ position: "relative", "--bits-scroll-area-corner-height": "0px", "--bits-scroll-area-corner-width": "0px" } as CSSProperties} id="bits-c230" dir="ltr">
                        <div className={"size-full rounded-[inherit] \x72ing-ring/\x310 \x6futline-ring/\x350 transition-[color,box-shadow] \x66ocus-visible:\x72ing-4 \x66ocus-visible:\x6futline-1 \x64ark:\x72ing-ring/\x320 \x64ark:\x6futline-ring/\x340"} style={{ overflow: "hidden scroll" }} id="bits-c231" data-scroll-area-viewport="">
                          <div id="bits-6" data-scroll-area-content="">
                            <div className="w-full" id="bits-c232">
                              <div className={"\x62order-b"} id="bits-c233" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c234" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c235" aria-expanded={accOpen("bits-c235", true)} aria-disabled="false" data-state={accOpen("bits-c235", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c235", true)} tabIndex={0}>Categories{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c236" data-state={accOpen("bits-c235", true) ? "open" : "closed"} hidden={!accOpen("bits-c235", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-frames-unisex" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm font-medium text-primary" htmlFor="category-frames-unisex">Frames Unisex</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-sunglasses" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="category-sunglasses">sunglasses</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-test-category" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="category-test-category">Test Category</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c240" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c241" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c242" aria-expanded={accOpen("bits-c242", true)} aria-disabled="false" data-state={accOpen("bits-c242", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c242", true)} tabIndex={0}>Bridge Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c243" data-state={accOpen("bits-c242", true) ? "open" : "closed"} hidden={!accOpen("bits-c242", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Bridge Width-17" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Bridge Width-17">17</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Bridge Width-19" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Bridge Width-19">19</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c246" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c247" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c248" aria-expanded={accOpen("bits-c248", true)} aria-disabled="false" data-state={accOpen("bits-c248", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c248", true)} tabIndex={0}>Color{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c249" data-state={accOpen("bits-c248", true) ? "open" : "closed"} hidden={!accOpen("bits-c248", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Color-Black" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Color-Black">Black</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Color-Blue" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Color-Blue">Blue</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Color-Leopard" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Color-Leopard">Leopard</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c253" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c254" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c255" aria-expanded={accOpen("bits-c255", true)} aria-disabled="false" data-state={accOpen("bits-c255", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c255", true)} tabIndex={0}>Colour{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c256" data-state={accOpen("bits-c255", true) ? "open" : "closed"} hidden={!accOpen("bits-c255", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Colour-Black" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Colour-Black">Black</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Colour-Blue" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Colour-Blue">Blue</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c259" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c260" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c261" aria-expanded={accOpen("bits-c261", true)} aria-disabled="false" data-state={accOpen("bits-c261", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c261", true)} tabIndex={0}>Frame Shape{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c262" data-state={accOpen("bits-c261", true) ? "open" : "closed"} hidden={!accOpen("bits-c261", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Frame Shape-Round" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Frame Shape-Round">Round</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c264" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c265" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c266" aria-expanded={accOpen("bits-c266", true)} aria-disabled="false" data-state={accOpen("bits-c266", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c266", true)} tabIndex={0}>Gender{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c267" data-state={accOpen("bits-c266", true) ? "open" : "closed"} hidden={!accOpen("bits-c266", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Gender-Unisex" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Gender-Unisex">Unisex</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c269" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c270" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c271" aria-expanded={accOpen("bits-c271", true)} aria-disabled="false" data-state={accOpen("bits-c271", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c271", true)} tabIndex={0}>Lens Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c272" data-state={accOpen("bits-c271", true) ? "open" : "closed"} hidden={!accOpen("bits-c271", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Lens Width-55" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Lens Width-55">55</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Lens Width-56" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Lens Width-56">56</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c275" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c276" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c277" aria-expanded={accOpen("bits-c277", true)} aria-disabled="false" data-state={accOpen("bits-c277", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c277", true)} tabIndex={0}>Material{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c278" data-state={accOpen("bits-c277", true) ? "open" : "closed"} hidden={!accOpen("bits-c277", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Material-Pc" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Material-Pc">Pc</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c280" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c281" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c282" aria-expanded={accOpen("bits-c282", true)} aria-disabled="false" data-state={accOpen("bits-c282", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c282", true)} tabIndex={0}>Prescription  Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c283" data-state={accOpen("bits-c282", true) ? "open" : "closed"} hidden={!accOpen("bits-c282", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Prescription  Compatible-Yes" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Prescription  Compatible-Yes">Yes</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c285" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c286" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c287" aria-expanded={accOpen("bits-c287", true)} aria-disabled="false" data-state={accOpen("bits-c287", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c287", true)} tabIndex={0}>Prescription Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c288" data-state={accOpen("bits-c287", true) ? "open" : "closed"} hidden={!accOpen("bits-c287", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Prescription Compatible-Yes" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Prescription Compatible-Yes">Yes</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c290" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c291" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c292" aria-expanded={accOpen("bits-c292", true)} aria-disabled="false" data-state={accOpen("bits-c292", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c292", true)} tabIndex={0}>Size{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c293" data-state={accOpen("bits-c292", true) ? "open" : "closed"} hidden={!accOpen("bits-c292", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Size-42 18 155" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Size-42 18 155">42 18 155</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Size-47 19 135" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Size-47 19 135">47 19 135</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"\x62order-b"} id="bits-c296" data-state="open" data-accordion-item="">
                                <div className="flex" id="bits-c297" role="heading" aria-level={3} data-state="open">
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c298" aria-expanded={accOpen("bits-c298", true)} aria-disabled="false" data-state={accOpen("bits-c298", true) ? "open" : "closed"} onClick={() => toggleAcc("bits-c298", true)} tabIndex={0}>Temple Length{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} id="bits-c299" data-state={accOpen("bits-c298", true) ? "open" : "closed"} hidden={!accOpen("bits-c298", true)}>
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Temple Length-138" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Temple Length-138">138</label>
                                      </div>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="facet-Temple Length-147" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5 text-transparent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                          </div>
                                        </button>
                                        <label className="cursor-pointer text-sm" htmlFor="facet-Temple Length-147">147</label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className={"mb-6 hidden items-center justify-between \x6dd:\x66lex"}>
                      <div className="relative min-w-96">
                        <input className={"flex h-10 rounded-md \x62order \x62order-input \x62g-background px-3 text-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 md:text-sm w-full py-2 pr-4 pl-10"} type="text" placeholder="Search products..." />
                        <svg className={"lucide-icon lucide lucide-search absolute top-1/2 left-3 \x2dtranslate-y-1/\x32 \x74ransform text-gray-400"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m21 21-4.34-4.34" />
                          <circle cx="11" cy="11" r="8" />
                        </svg>
                      </div>
                      <div className="relative">
                          <select className={"appearance-none rounded-full \x62order \x62order-gray-300 bg-white py-2 pr-10 pl-4 \x66ocus:\x62order-primary \x66ocus:\x72ing-2 \x66ocus:\x72ing-primary/\x320 \x66ocus:\x6futline-hidden"} defaultValue="products">
                            <option value="products">List by: Products</option>
                            <option value="variants">List by: Variants</option>
                          </select>
                        <svg className={"lucide-icon lucide pointer-events-none absolute top-1/2 right-3 \x2dtranslate-y-1/\x32 \x74ransform text-gray-500"} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                      <div className="relative">
                          <select className={"appearance-none rounded-full \x62order \x62order-gray-300 bg-white py-2 pr-10 pl-4 \x66ocus:\x62order-primary \x66ocus:\x72ing-2 \x66ocus:\x72ing-primary/\x320 \x66ocus:\x6futline-hidden"} defaultValue="default">
                            <option value="default">Sort by: Default</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name-asc">Name: A to Z</option>
                            <option value="name-desc">Name: Z to A</option>
                          </select>
                        <svg className={"lucide-icon lucide pointer-events-none absolute top-1/2 right-3 \x2dtranslate-y-1/\x32 \x74ransform text-gray-500"} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                    <div className={"grid w-full grid-cols-1 gap-4 \x6din-[\x324rem]:\x67rid-cols-2 sm:gap-3.5 md:grid-cols-3 xl:grid-cols-4 \x32xl:\x67rid-cols-5 \x32xl:\x67ap-x-6 \x32xl:\x67ap-y-9 \x33xl:\x67rid-cols-6 \x34xl:\x67ap-10"}>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-f7b4846de403.svg" alt="Test Product Alpha" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Test Group"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-alpha">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"Test Product Alpha"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Test Category"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵29.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-alpha">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-62a591d943ef.svg" alt="Test Product Beta" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Test Group"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-beta">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"Test Product Beta"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Test Category"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵49.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-beta">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-b96612b138fe.jpg" alt="quavo frames" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Test Group"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/quavo-frames-824191">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"quavo frames"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Test Category"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵185.00"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/quavo-frames-824191">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-ece1b139c367.jpg" alt="gavyn sunnies" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"eyewear"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/gavyn-sunnies-602600">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"gavyn sunnies"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"sunglasses"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵145.00"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/gavyn-sunnies-602600">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-149cece8f6fc.png" alt="test product in stock" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Frame"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-in-stock">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"test product in stock"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Frames Unisex"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵29.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-in-stock">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-149cece8f6fc.png" alt="test product low stock" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Frame"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-low-stock">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"test product low stock"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Frames Unisex"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵29.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-low-stock">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-c249c590de42.svg" alt="test product no image" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Frame"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-no-image">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"test product no image"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Frames Unisex"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵29.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-no-image">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-149cece8f6fc.png" alt="test product featured" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Frame"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-featured">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"test product featured"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Frames Unisex"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵29.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-featured">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-149cece8f6fc.png" alt="test product variants" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Frame"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-variants">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"test product variants"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Frames Unisex"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 3 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵34.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-variants">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-149cece8f6fc.png" alt="test product discounted" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Frame"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-discounted">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"test product discounted"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Frames Unisex"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵49.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-discounted">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs \x67roup \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[-5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"} data-testid="product-card">
                          <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[4/\x33]"}>
                            <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/store-149cece8f6fc.png" alt="test product long text" />
                            {" "}
                            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.5 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>
                              {"Frame"}
                            </span>
                          </div>
                          {" "}
                          <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                            <div className={"\x66lex \x66lex-col \x67ap-1"}>
                              <div className={"\x66lex \x69tems-start \x6austify-between"}>
                                <div>
                                  <a data-testid="product-card-link" className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-long-text">
                                    <h3 data-testid="product-card-name" className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[2lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>
                                      {"test product long text"}
                                    </h3>
                                  </a>
                                  {" "}
                                  <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>
                                    {"Frames Unisex"}
                                  </h4>
                                  {" "}
                                  <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>
                                    {"Available in 1 different variants"}
                                  </h5>
                                  {" "}
                                  <p className={"\x74ext-xs"} />
                                  {" "}
                                </div>
                              </div>
                              {" "}
                              <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                                <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>
                                  <span className={"\x66ont-lighter \x74ext-sm"}>
                                    {"from"}
                                  </span>
                                  {" GH₵29.99"}
                                </p>
                                {" "}
                                <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-long-text">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"\x6cucide-icon \x6cucide \x6cucide-eye"}>
                                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                    <circle cx="12" cy="12" r="3" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                    </div>
                    <div className="mt-12 flex justify-center">
                      <div className={"flex items-center \x73pace-x-2 rounded-full \x62order \x62order-border/\x350 \x62g-white/\x360 p-2 \x73hadow-sm \x62ackdrop-blur-sm"}>
                        <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center whitespace-nowrap \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 text-start justify-start gap-1.5 \x68as-[>\x73vg]:\x70x-2.\x35 h-auto rounded-full px-5 py-2.5 text-base font-medium text-muted-foreground transition-colors \x68over:\x62g-brand-700/\x310 hover:text-brand-700"} aria-disabled="true" data-slot="button" role="link" tabIndex={-1}> Previous</a>
                        <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 text-primary \x75nderline-offset-4 text-start justify-start h-8 gap-1.5 rounded-md px-3 \x68as-[>\x73vg]:\x70x-2.\x35"} data-slot="button" type="button" disabled> showing 11 out of 11 items</button>
                        <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center whitespace-nowrap \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 text-start justify-start gap-1.5 \x68as-[>\x73vg]:\x70x-2.\x35 h-auto rounded-full px-5 py-2.5 text-base font-medium text-muted-foreground transition-colors \x68over:\x62g-brand-700/\x310 hover:text-brand-700"} aria-disabled="true" data-slot="button" role="link" tabIndex={-1}> Next</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          <ImportedFooter />
        </div>
        <button className={"help-button fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full \x62order \x62g-background px-4 py-2 text-sm font-medium text-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} type="button" aria-label="Help" aria-haspopup="dialog" onClick={onHelp}>
          <svg className="lucide-icon lucide size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
          <span>Help</span>
        </button>
        <ImportedDialogs overlay={overlay} onClose={closeOverlay} />
        <div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true">Shop Eyewear — Affordables</div>
      </div>

    </>
  );
}

function ImportedHeader({ menuOpen, onMenuToggle, onSearch }: { menuOpen: boolean; onMenuToggle: () => void; onSearch: (event: MouseEvent<HTMLElement>) => void }) {
  return (
    <header className={"app-fixed-top fixed top-0 right-0 left-0 z-50 min-h-20 transition-[height] duration-300  \x62g-black/\x330 py-5 text-white \x62ackdrop-blur-xs"} style={menuOpen ? { height: "560px", backgroundColor: "transparent" } : { height: "80px" }} data-import-menu-open={menuOpen ? "true" : undefined} data-website-chrome="" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":641}}"}>
      <div className={"\x63ontainer mx-auto flex items-center justify-between px-4"}>
        <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white z-50"} href="/">
          <picture>
            <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
            <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
            <img className="h-10 w-auto" src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
          </picture>
        </a>
        <nav className={"hidden items-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/contact-us">Contact</a></nav>
        <div className={"hidden items-center \x73pace-x-4 \x6dd:\x66lex"}><button className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} type="button" aria-label="Search" aria-haspopup="dialog" onClick={onSearch} title="Search (Ctrl+K)" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"}><svg className="lucide-icon lucide lucide-search text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":641}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"} href="/auth" title="Sign in"><svg className="lucide-icon lucide lucide-user text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":641}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 relative transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"} href="/cart"><svg className="lucide-icon lucide lucide-shopping-cart text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":641}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs size-9 group bg-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] rounded-full p-2 text-white \x68over:\x62g-white/\x315 transition-colors"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":641}}"}>{" "}<svg className={"lucide-icon lucide h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg className={"lucide-icon lucide absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
        <button className={"z-50 rounded-full p-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 transition-colors"} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={onMenuToggle} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"}>
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-x text-primary"}>
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          ) : (
            <svg className="lucide-icon lucide text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
          )}
        </button>
      </div>
      {menuOpen && <ImportedMobileMenu onSearch={onSearch} />}
    </header>
  );
}

function ImportedFooter() {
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
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/guides/using-your-account">Using your account</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/help">Support &amp; Help</a>
              </li>
              <li>
                <button className="text-sm text-gray-400 transition-colors hover:text-white" type="button">Install the app</button>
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
  const openOverlay = (kind: ImportedOverlay) => (event: MouseEvent<HTMLElement>) => {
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

function ImportedMobileMenu({ onSearch }: { onSearch: (event: MouseEvent<HTMLElement>) => void }) {
  return (
      <div className={"fixed! inset-0! z-40! h-fit! bg-gray-100/70! pt-20! text-gray-700! md:hidden! dark:bg-neutral-900/70! dark:text-neutral-200!"}>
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
