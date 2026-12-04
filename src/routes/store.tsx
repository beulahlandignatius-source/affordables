import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/store.css?raw";

export const Route = createFileRoute("/store")({
  head: () => ({ meta: [{ title: "Shop Eyewear — Affordables" }] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <div style={{ display: "contents" }} data-site-import-carousel-root="0">
        <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
        <div className={"flex min-h-screen flex-col bg-white \x64ark:\x62g-stone-950"}>
          <ImportedHeader />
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
                      <button className={"rounded-xl \x62order-2 p-4 transition-all \x62order-primary \x62g-primary/\x35 \x73hadow-md"}>
                        <div className="flex flex-col items-center gap-2 text-center">
                          <div>
                            <p className="text-sm font-semibold text-primary">All Products</p>
                            <p className="mt-1 text-xs text-muted-foreground">7 products</p>
                          </div>
                        </div>
                      </button>
                      <button className={"rounded-xl \x62order-2 p-4 transition-all \x62order-border \x62g-background \x68over:\x62order-primary/\x350 \x68over:\x62g-muted/\x350"}>
                        <div className="flex flex-col items-center gap-2 text-center">
                          <div>
                            <p className="text-sm font-semibold text-foreground">Frame</p>
                            <p className="mt-1 text-xs text-muted-foreground">7 products</p>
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c161" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Categories{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c162" data-state="open">
                                    <div className="pt-0 pb-4">
                                      <div className={"\x73pace-y-2 pt-2"}>
                                        <div className="flex items-start gap-1 text-sm">
                                          <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-frames-unisex" role="checkbox" type="button" aria-checked="true" aria-required="false" aria-readonly="false" data-state="checked">
                                            <div className="flex size-4 items-center justify-center text-current">
                                              <svg className="lucide-icon lucide size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c168" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Bridge Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c169" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c174" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Color{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c175" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c181" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Colour{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c182" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c187" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Frame Shape{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c188" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c192" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Gender{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c193" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c197" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Lens Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c198" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c203" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Material{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c204" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c208" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Prescription  Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c209" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c213" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Prescription Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c214" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c218" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Size{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c219" data-state="open">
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
                                    <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c224" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Temple Length{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                  </div>
                                  <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "0px", "--bits-accordion-content-width": "0px" } as CSSProperties} id="bits-c225" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c235" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Categories{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "100px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c236" data-state="open">
                                  <div className="pt-0 pb-4">
                                    <div className={"\x73pace-y-2 pt-2"}>
                                      <div className="flex items-start gap-1 text-sm">
                                        <button className={"peer box-content shrink-0 rounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground size-4 \x73cale-75"} id="category-frames-unisex" role="checkbox" type="button" aria-checked="true" aria-required="false" aria-readonly="false" data-state="checked">
                                          <div className="flex size-4 items-center justify-center text-current">
                                            <svg className="lucide-icon lucide size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c242" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Bridge Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "72px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c243" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c248" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Color{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "100px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c249" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c255" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Colour{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "72px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c256" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c261" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Frame Shape{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "44px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c262" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c266" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Gender{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "44px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c267" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c271" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Lens Width{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "72px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c272" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c277" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Material{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "44px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c278" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c282" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Prescription  Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "44px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c283" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c287" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Prescription Compatible{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "44px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c288" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c292" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Size{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "72px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c293" data-state="open">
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
                                  <button className={"flex flex-1 items-center justify-between font-medium transition-all \x68over:\x75nderline [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-2"} type="button" id="bits-c298" aria-expanded="true" aria-disabled="false" data-state="open" tabIndex={0}>Temple Length{" "}<svg className="lucide-icon lucide size-4 shrink-0 transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                                </div>
                                <div className={"overflow-hidden text-sm transition-all \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--bits-accordion-content-height": "72px", "--bits-accordion-content-width": "126px" } as CSSProperties} id="bits-c299" data-state="open">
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
                        <div>
                          <span role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-qmJPW-panel" aria-activedescendant="bb-customSelect-qmJPW-selectedOption" tabIndex={0}>
                            <span>List by: Products</span>
                          </span>
                          <select className={"appearance-none rounded-full \x62order \x62order-gray-300 bg-white py-2 pr-10 pl-4 \x66ocus:\x62order-primary \x66ocus:\x72ing-2 \x66ocus:\x72ing-primary/\x320 \x66ocus:\x6futline-hidden"} tabIndex={-1} defaultValue="products">
                            <option value="products">List by: Products</option>
                            <option value="variants">List by: Variants</option>
                          </select>
                          <div id="bb-customSelect-qmJPW-panel" role="listbox">
                            <div role="option" id="bb-customSelect-qmJPW-selectedOption">List by: Products</div>
                            <div role="option">List by: Variants</div>
                          </div>
                        </div>
                        <svg className={"lucide-icon lucide pointer-events-none absolute top-1/2 right-3 \x2dtranslate-y-1/\x32 \x74ransform text-gray-500"} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                      <div className="relative">
                        <div>
                          <span role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-ILrd0-panel" aria-activedescendant="bb-customSelect-ILrd0-selectedOption" tabIndex={0}>
                            <span>Sort by: Default</span>
                          </span>
                          <select className={"appearance-none rounded-full \x62order \x62order-gray-300 bg-white py-2 pr-10 pl-4 \x66ocus:\x62order-primary \x66ocus:\x72ing-2 \x66ocus:\x72ing-primary/\x320 \x66ocus:\x6futline-hidden"} tabIndex={-1} defaultValue="default">
                            <option value="default">Sort by: Default</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name-asc">Name: A to Z</option>
                            <option value="name-desc">Name: Z to A</option>
                          </select>
                          <div id="bb-customSelect-ILrd0-panel" role="listbox">
                            <div role="option" id="bb-customSelect-ILrd0-selectedOption">Sort by: Default</div>
                            <div role="option">Price: Low to High</div>
                            <div role="option">Price: High to Low</div>
                            <div role="option">Name: A to Z</div>
                            <div role="option">Name: Z to A</div>
                          </div>
                        </div>
                        <svg className={"lucide-icon lucide pointer-events-none absolute top-1/2 right-3 \x2dtranslate-y-1/\x32 \x74ransform text-gray-500"} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                    <div className="mb-6 flex flex-wrap items-center gap-2">
                      <span className="text-sm text-gray-500">Active filters:</span>
                      <div className="flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs">Category: Frames Unisex <button className="ml-2 text-gray-500 hover:text-gray-700" aria-label="Remove Category: Frames Unisex">×</button></div>
                      <button className={"text-sm text-primary \x68over:\x75nderline"}>Clear all</button>
                    </div>
                    <div className={"grid w-full grid-cols-1 gap-4 \x6din-[\x324rem]:\x67rid-cols-2 sm:gap-3.5 md:grid-cols-3 xl:grid-cols-4 \x32xl:\x67rid-cols-5 \x32xl:\x67ap-x-6 \x32xl:\x67ap-y-9 \x33xl:\x67rid-cols-6 \x34xl:\x67ap-10"}>
                      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg [will-change:opacity,_transform]"} style={{ opacity: "0", transform: "translateY(150px)", filter: "blur(4px)" } as CSSProperties}>
                        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
                          <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order text-xs transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent absolute top-3 right-3 \x62g-primary px-2.5 py-1 font-medium text-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
                        </div>
                        <div className={"\x62order \x62order-border/\x350 bg-white p-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <a className={"transition-colors duration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0"} href="/products/test-product-in-stock">
                                  <h3 className={"\x6cine-clamp-1 font-semibold text-gray-900 capitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product in stock</h3>
                                </a>
                                <h4 className="text-sm text-muted-foreground">Frames Unisex</h4>
                                <h5 className="mb-2 text-xs font-medium">Available in 1 different variants</h5>
                                <p className="text-xs" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <p className={"text-lg font-bold text-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className="text-sm">from</span> GH₵29.99</p>
                              <a className={"relative z-10 flex items-center justify-center rounded-full \x62order bg-white p-3 transition-colors duration-200 \x68over:\x62g-primary hover:text-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-in-stock">
                                <svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg [will-change:opacity,_transform]"} style={{ opacity: "0", transform: "translateY(150px)", filter: "blur(4px)" } as CSSProperties}>
                        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
                          <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order text-xs transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent absolute top-3 right-3 \x62g-primary px-2.5 py-1 font-medium text-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
                        </div>
                        <div className={"\x62order \x62order-border/\x350 bg-white p-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <a className={"transition-colors duration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0"} href="/products/test-product-low-stock">
                                  <h3 className={"\x6cine-clamp-1 font-semibold text-gray-900 capitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product low stock</h3>
                                </a>
                                <h4 className="text-sm text-muted-foreground">Frames Unisex</h4>
                                <h5 className="mb-2 text-xs font-medium">Available in 1 different variants</h5>
                                <p className="text-xs" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <p className={"text-lg font-bold text-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className="text-sm">from</span> GH₵29.99</p>
                              <a className={"relative z-10 flex items-center justify-center rounded-full \x62order bg-white p-3 transition-colors duration-200 \x68over:\x62g-primary hover:text-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-low-stock">
                                <svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg [will-change:opacity,_transform]"} style={{ opacity: "0", transform: "translateY(150px)", filter: "blur(4px)" } as CSSProperties}>
                        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-29ceef299a4f3f27733fbac6638a359b.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-29ceef299a4f3f27733fbac6638a359b.png 262w" sizes="150px" />
                          <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order text-xs transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent absolute top-3 right-3 \x62g-primary px-2.5 py-1 font-medium text-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
                        </div>
                        <div className={"\x62order \x62order-border/\x350 bg-white p-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <a className={"transition-colors duration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0"} href="/products/test-product-no-image">
                                  <h3 className={"\x6cine-clamp-1 font-semibold text-gray-900 capitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product no image</h3>
                                </a>
                                <h4 className="text-sm text-muted-foreground">Frames Unisex</h4>
                                <h5 className="mb-2 text-xs font-medium">Available in 1 different variants</h5>
                                <p className="text-xs" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <p className={"text-lg font-bold text-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className="text-sm">from</span> GH₵29.99</p>
                              <a className={"relative z-10 flex items-center justify-center rounded-full \x62order bg-white p-3 transition-colors duration-200 \x68over:\x62g-primary hover:text-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-no-image">
                                <svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg [will-change:opacity,_transform]"} style={{ opacity: "0", transform: "translateY(150px)", filter: "blur(4px)" } as CSSProperties}>
                        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured" />
                          <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order text-xs transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent absolute top-3 right-3 \x62g-primary px-2.5 py-1 font-medium text-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
                        </div>
                        <div className={"\x62order \x62order-border/\x350 bg-white p-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <a className={"transition-colors duration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0"} href="/products/test-product-featured">
                                  <h3 className={"\x6cine-clamp-1 font-semibold text-gray-900 capitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product featured</h3>
                                </a>
                                <h4 className="text-sm text-muted-foreground">Frames Unisex</h4>
                                <h5 className="mb-2 text-xs font-medium">Available in 1 different variants</h5>
                                <p className="text-xs" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <p className={"text-lg font-bold text-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className="text-sm">from</span> GH₵29.99</p>
                              <a className={"relative z-10 flex items-center justify-center rounded-full \x62order bg-white p-3 transition-colors duration-200 \x68over:\x62g-primary hover:text-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-featured">
                                <svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg [will-change:opacity,_transform]"} style={{ opacity: "0", transform: "translateY(150px)", filter: "blur(4px)" } as CSSProperties}>
                        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
                          <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order text-xs transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent absolute top-3 right-3 \x62g-primary px-2.5 py-1 font-medium text-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
                        </div>
                        <div className={"\x62order \x62order-border/\x350 bg-white p-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <a className={"transition-colors duration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0"} href="/products/test-product-variants">
                                  <h3 className={"\x6cine-clamp-1 font-semibold text-gray-900 capitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product variants</h3>
                                </a>
                                <h4 className="text-sm text-muted-foreground">Frames Unisex</h4>
                                <h5 className="mb-2 text-xs font-medium">Available in 3 different variants</h5>
                                <p className="text-xs" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <p className={"text-lg font-bold text-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className="text-sm">from</span> GH₵34.99</p>
                              <a className={"relative z-10 flex items-center justify-center rounded-full \x62order bg-white p-3 transition-colors duration-200 \x68over:\x62g-primary hover:text-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-variants">
                                <svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg [will-change:opacity,_transform]"} style={{ opacity: "0", transform: "translateY(150px)", filter: "blur(4px)" } as CSSProperties}>
                        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
                          <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order text-xs transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent absolute top-3 right-3 \x62g-primary px-2.5 py-1 font-medium text-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
                        </div>
                        <div className={"\x62order \x62order-border/\x350 bg-white p-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <a className={"transition-colors duration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0"} href="/products/test-product-discounted">
                                  <h3 className={"\x6cine-clamp-1 font-semibold text-gray-900 capitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product discounted</h3>
                                </a>
                                <h4 className="text-sm text-muted-foreground">Frames Unisex</h4>
                                <h5 className="mb-2 text-xs font-medium">Available in 1 different variants</h5>
                                <p className="text-xs" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <p className={"text-lg font-bold text-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className="text-sm">from</span> GH₵49.99</p>
                              <a className={"relative z-10 flex items-center justify-center rounded-full \x62order bg-white p-3 transition-colors duration-200 \x68over:\x62g-primary hover:text-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-discounted">
                                <svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg [will-change:opacity,_transform]"} style={{ opacity: "0", transform: "translateY(150px)", filter: "blur(4px)" } as CSSProperties}>
                        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
                          <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order text-xs transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent absolute top-3 right-3 \x62g-primary px-2.5 py-1 font-medium text-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
                        </div>
                        <div className={"\x62order \x62order-border/\x350 bg-white p-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <a className={"transition-colors duration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0"} href="/products/test-product-long-text">
                                  <h3 className={"\x6cine-clamp-1 font-semibold text-gray-900 capitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product long text</h3>
                                </a>
                                <h4 className="text-sm text-muted-foreground">Frames Unisex</h4>
                                <h5 className="mb-2 text-xs font-medium">Available in 1 different variants</h5>
                                <p className="text-xs" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <p className={"text-lg font-bold text-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className="text-sm">from</span> GH₵29.99</p>
                              <a className={"relative z-10 flex items-center justify-center rounded-full \x62order bg-white p-3 transition-colors duration-200 \x68over:\x62g-primary hover:text-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-long-text">
                                <svg className="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                        <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 text-primary \x75nderline-offset-4 text-start justify-start h-8 gap-1.5 rounded-md px-3 \x68as-[>\x73vg]:\x70x-2.\x35"} data-slot="button" type="button" disabled> showing 7 out of 7 items</button>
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
        <button className={"help-button fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full \x62order \x62g-background px-4 py-2 text-sm font-medium text-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} type="button" aria-label="Help">
          <svg className="lucide-icon lucide size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
          <span>Help</span>
        </button>
        <div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true">Shop Eyewear — Affordables</div>
      </div>

    </>
  );
}

function ImportedHeader() {
  return (
    <header className={"app-fixed-top fixed top-0 right-0 left-0 z-50 min-h-20 transition-[height] duration-300  \x62g-black/\x330 py-5 text-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-website-chrome="" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":641}}"}>
      <div className={"\x63ontainer mx-auto flex items-center justify-between px-4"}>
        <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white z-50"} href="/">
          <picture>
            <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
            <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
            <img className="h-10 w-auto" src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
          </picture>
        </a>
        <nav className={"hidden items-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="?">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":641}}"} href="/contact-us">Contact</a></nav>
        <div className={"hidden items-center \x73pace-x-4 \x6dd:\x66lex"}><button className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} type="button" aria-label="Search" title="Search (Ctrl+K)" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"}><svg className="lucide-icon lucide lucide-search text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":641}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"} href="/auth" title="Sign in"><svg className="lucide-icon lucide lucide-user text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":641}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 relative transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"} href="/cart"><svg className="lucide-icon lucide lucide-shopping-cart text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":641}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs size-9 group bg-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] rounded-full p-2 text-white \x68over:\x62g-white/\x315 transition-colors"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":641}}"}>{" "}<svg className={"lucide-icon lucide h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg className={"lucide-icon lucide absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
        <button className={"z-50 rounded-full p-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 transition-colors"} aria-label="Open menu" aria-expanded="false" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":648},\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":641}}"}>
          <svg className="lucide-icon lucide text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
        </button>
      </div>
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
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="?">All Products</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="?category=frames">Frames</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="?category=lenses">Lenses</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="/prescriptions">Prescriptions</a>
              </li>
              <li>
                <a className="text-sm text-gray-400 transition-colors hover:text-white" href="?category=accessories">Accessories</a>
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
