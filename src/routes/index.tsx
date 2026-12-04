import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "AffordablesGH — Premium Eyewear in Ghana" }] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const [activeSlide0, setActiveSlide0] = useState(0);
  useImportedLayout();
  const carouselContent0 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<div className={"\x6fverflow-hidden"}>
  <div className={"\x66lex \x2dml-4"} style={{ transform: "translate3d(0px, 0px, 0px)" }}>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "ac4c1-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/169ad6e79a7f5281.jpg\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>With blue light protection</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Cihan Frames</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Protects your eye from harmful blue light rays in style</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="https://affordablesgh.com/shop">Shop Now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "bcce3-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 1</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "f78a4-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 2</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 3</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<div className={"\x72elative \x63ontainer \x6dx-auto \x70x-4"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x6ceft-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-left \x73ize-4"}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x72ight-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x73ize-4"}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<div className={"\x6fverflow-hidden"}>
  <div className={"\x66lex \x2dml-4"} style={{ transform: "translate3d(-3073.81px, 0px, 0px)" }}>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "ac4c1-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/169ad6e79a7f5281.jpg\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>With blue light protection</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Cihan Frames</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Protects your eye from harmful blue light rays in style</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="https://affordablesgh.com/shop">Shop Now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "bcce3-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 1</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "f78a4-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 2</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 3</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<div className={"\x72elative \x63ontainer \x6dx-auto \x70x-4"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x6ceft-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-left \x73ize-4"}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x72ight-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x73ize-4"}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide0 === 2 && <Fragment key={2}>
<div className={"\x6fverflow-hidden"}>
  <div className={"\x66lex \x2dml-4"} style={{ transform: "translate3d(-6147.78px, 0px, 0px)" }}>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} style={{ transform: "translate3d(6148px, 0px, 0px)" }} {...({ key: "ac4c1-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/169ad6e79a7f5281.jpg\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>With blue light protection</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Cihan Frames</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Protects your eye from harmful blue light rays in style</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="https://affordablesgh.com/shop">Shop Now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "bcce3-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 1</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "f78a4-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 2</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 3</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<div className={"\x72elative \x63ontainer \x6dx-auto \x70x-4"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x6ceft-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-left \x73ize-4"}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x72ight-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x73ize-4"}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide0 === 3 && <Fragment key={3}>
<div className={"\x6fverflow-hidden"}>
  <div className={"\x66lex \x2dml-4"} style={{ transform: "translate3d(-3073.75px, 0px, 0px)" }}>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "ac4c1-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/169ad6e79a7f5281.jpg\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>With blue light protection</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Cihan Frames</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Protects your eye from harmful blue light rays in style</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="https://affordablesgh.com/shop">Shop Now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "bcce3-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 1</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "f78a4-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 2</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x77-full"} {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x72elative \x66lex \x61spect-video \x77-full \x69tems-center \x6fverflow-hidden \x62g-cover \x62g-left \x62g-no-repeat \x32xl:\x62g-center \x33xl:\x6dax-h-[\x350vh] \x33xl:\x62g-size-[\x385vw] \x34xl:\x6dax-h-[\x340vh] \x34xl:\x62g-size-[\x370vw] \x64ark:\x62rightness-70 \x64ark:\x63ontrast-105"} style={{ backgroundImage: "url(\"/site-assets/25c799d1c7f14b6d.png\")" }}>
        <div className={"\x61bsolute \x69nset-0 \x62g-black/\x330"} />
        <div className={"\x72elative \x7a-20 \x63ontainer \x6dx-auto \x70x-4"}>
          <div className={"\x61nimate-fade-up \x6dax-w-xl \x74ext-white"}>
            <div className={"\x6db-6 \x69nline-block \x72ounded-full \x62g-white/\x320 \x70x-4 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>Test</div>
            <h1 className={"\x6db-6 \x74ext-4xl \x6ceading-tight \x66ont-bold \x6dd:\x74ext-5xl \x6cg:\x74ext-6xl"}>Test Slide Large 3</h1>
            <p className={"\x6db-8 \x6dax-w-md \x74ext-lg \x74ext-white/\x380"}>Seeded test slide.</p>
            <div className={"\x66lex \x66lex-wrap \x67ap-4"}>
              <a className={"\x66lex \x69tems-center \x72ounded-full \x62g-white \x70x-6 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-all \x64uration-300 \x68over:\x73hadow-lg \x68over:\x73hadow-white/\x320 \x61ctive:\x73cale-95 \x64ark:\x62g-gray-700"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-2"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className={"\x72ounded-full \x62order \x62order-white/\x350 \x70x-6 \x70y-3 \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62order-white \x68over:\x62g-white/\x310"} href="/frequently-asked-questions">Find out more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<div className={"\x72elative \x63ontainer \x6dx-auto \x70x-4"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x6ceft-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-left \x73ize-4"}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }} data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x73ize-8 \x74ouch-manipulation \x72ounded-full \x61bsolute \x74op-1/\x32 \x72ight-4 \x68-12 \x77-12 \x2dtranslate-y-1/\x32 \x62order-0 \x62g-white/\x320 \x74ext-white \x62ackdrop-blur-xs \x68over:\x62g-white/\x340"} type="button">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x73ize-4"}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
      <div style={{ display: "contents" }} data-site-import-carousel-root="2">
        <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} />
        <div className={"\x66lex \x6din-h-screen \x66lex-col \x62g-white \x64ark:\x62g-stone-950"}>
          <div data-website-chrome="" className={"\x72elative \x6dt-20 \x2dmb-15 \x62g-primary \x70x-4 \x70y-2 \x74ext-primary-foreground"}>
            <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-center \x67ap-4 \x74ext-center \x74ext-sm \x66ont-medium \x73m:\x74ext-base"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-megaphone \x68idden \x68-5 \x77-5 \x73m:\x62lock"}><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /><path d="M8 6v8" /></svg> <span>5% off everything this season Use code <strong className={"\x6dx-1 \x72ounded \x62g-white/\x320 \x70x-1.\x35 \x70y-0.\x35 \x66ont-black \x74racking-wider \x75ppercase"}>TESTPROMO</strong> for
              5% off!</span> <a className={"\x6dl-2 \x75nderline \x68over:\x74ext-white/\x380"} href="/promotions">Details</a></div>
            <button className={"\x61bsolute \x74op-1/\x32 \x72ight-2 \x2dtranslate-y-1/\x32 \x72ounded-full \x70-1 \x68over:\x62g-white/\x310"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-x \x68-4 \x77-4"}>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <ImportedHeader />
          <main data-app-page-main="" className={"\x67row"}>
            <div className={"\x68idden"}>[object Object]
            </div>
            <div className={"\x77-full"}>
              <div className={"\x72elative \x77-full"} role="region" aria-roledescription="carousel" data-site-import-carousel-root="0">{carouselContent0}</div>
            </div>
            <ImportedSection />
            <ImportedSectionFeaturedProducts />
            <ImportedSectionFlashSalesPriceDrops />
            <ImportedSectionExploreOurCollections />
            <ImportedSectionBestsellingProducts />
            <ImportedSectionAffordablesGh />
            <ImportedSectionWhyChooseUs />
          </main>
          <ImportedFooter />
        </div>
        <button type="button" aria-label="Help" className={"help-button \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x69nline-flex \x6din-h-11 \x69tems-center \x67ap-2 \x72ounded-full \x62order \x62g-background \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-question-mark \x73ize-5"} aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
          <span>Help</span>
        </button>
        <div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>AffordablesGH — Premium Eyewear in Ghana</div>
      </div>

    </>
  );
}

function ImportedHeader() {
  return (
    <header data-website-chrome="" className={"app-fixed-top \x66ixed \x74op-0 \x72ight-0 \x6ceft-0 \x7a-50 \x6din-h-20 \x74ransition-[\x68eight] \x64uration-300  \x62g-black/\x330 \x70y-5 \x74ext-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
      <div className={"\x63ontainer \x6dx-auto \x66lex \x69tems-center \x6austify-between \x70x-4"}>
        <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white \x7a-50"} href="/">
          <picture>
            <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
            <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
            <img className={"\x68-10 \x77-auto"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
          </picture>
        </a>
        <nav className={"\x68idden \x69tems-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 \x74ransition-colors"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":648},\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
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
  );
}

function ImportedSection() {
  return (
    <section className={"\x62order-t \x62order-gray-100 \x70x-4 \x70y-12 \x64ark:\x62order-neutral-700"}>
      <div className={"\x63ontainer \x6dx-auto"}>
        <div className={"\x72elative \x77-full"} role="region" aria-roledescription="carousel">
          <div className={"\x6fverflow-hidden"}>
            <div className={"\x66lex \x2dml-4"} style={{ transform: "translate3d(0px, 0px, 0px)" }}>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} {...({ key: "1" } as any)}>
                <div className={"\x72ounded-lg \x62order \x74ext-card-foreground \x68-full \x62order-none \x73hadow-xs \x62g-emerald-50/\x350"}>
                  <div className={"\x66lex \x68-48 \x66lex-col \x69tems-center \x6austify-center \x70-6 \x74ext-center"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-truck \x6db-3 \x68-8 \x77-8 \x74ext-emerald-500 \x64ark:\x74ext-emerald-500/\x370"}>
                      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                      <path d="M15 18H9" />
                      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                      <circle cx="17" cy="18" r="2" />
                      <circle cx="7" cy="18" r="2" />
                    </svg>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-gray-900"}>Delivery Nationwide</h3>
                    <p className={"\x6dt-1 \x74ext-sm \x74ext-gray-600 \x64ark:\x74ext-neutral-800"}>Priced by your location</p>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} {...({ key: "2" } as any)}>
                <div className={"\x72ounded-lg \x62order \x74ext-card-foreground \x68-full \x62order-none \x73hadow-xs \x62g-amber-50/\x350"}>
                  <div className={"\x66lex \x68-48 \x66lex-col \x69tems-center \x6austify-center \x70-6 \x74ext-center"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-star \x6db-3 \x68-8 \x77-8 \x74ext-amber-400 \x64ark:\x74ext-amber-400/\x370"}>
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-gray-900"}>150k+ 4.5 Reviews</h3>
                    <p className={"\x6dt-1 \x74ext-sm \x74ext-gray-600 \x64ark:\x74ext-neutral-800"}>Trusted by customers</p>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} {...({ key: "3" } as any)}>
                <div className={"\x72ounded-lg \x62order \x74ext-card-foreground \x68-full \x62order-none \x73hadow-xs \x62g-indigo-50/\x350"}>
                  <div className={"\x66lex \x68-48 \x66lex-col \x69tems-center \x6austify-center \x70-6 \x74ext-center"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-truck \x6db-3 \x68-8 \x77-8 \x74ext-indigo-500 \x64ark:\x74ext-indigo-500/\x370"}>
                      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                      <path d="M15 18H9" />
                      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                      <circle cx="17" cy="18" r="2" />
                      <circle cx="7" cy="18" r="2" />
                    </svg>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-gray-900"}>30-Day Returns</h3>
                    <p className={"\x6dt-1 \x74ext-sm \x74ext-gray-600 \x64ark:\x74ext-neutral-800"}>Satisfaction guaranteed</p>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} {...({ key: "4" } as any)}>
                <div className={"\x72ounded-lg \x62order \x74ext-card-foreground \x68-full \x62order-none \x73hadow-xs \x62g-red-50/\x350"}>
                  <div className={"\x66lex \x68-48 \x66lex-col \x69tems-center \x6austify-center \x70-6 \x74ext-center"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-heart \x6db-3 \x68-8 \x77-8 \x74ext-red-500 \x64ark:\x74ext-red-500/\x370"}>
                      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                    </svg>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-gray-900"}>Best Customer Service</h3>
                    <p className={"\x6dt-1 \x74ext-sm \x74ext-gray-600 \x64ark:\x74ext-neutral-800"}>Here to help 24/7</p>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} {...({ key: "5" } as any)}>
                <div className={"\x72ounded-lg \x62order \x74ext-card-foreground \x68-full \x62order-none \x73hadow-xs \x62g-amber-50/\x350"}>
                  <div className={"\x66lex \x68-48 \x66lex-col \x69tems-center \x6austify-center \x70-6 \x74ext-center"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-trophy \x6db-3 \x68-8 \x77-8 \x74ext-amber-400 \x64ark:\x74ext-amber-400/\x370"}>
                      <path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" />
                      <path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" />
                      <path d="M18 9h1.5a1 1 0 0 0 0-5H18" />
                      <path d="M4 22h16" />
                      <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
                      <path d="M6 9H4.5a1 1 0 0 1 0-5H6" />
                    </svg>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-gray-900"}>#1 Online Eyewear Retailer</h3>
                    <p className={"\x6dt-1 \x74ext-sm \x74ext-gray-600 \x64ark:\x74ext-neutral-800"}>Industry leading quality</p>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} {...({ key: "6" } as any)}>
                <div className={"\x72ounded-lg \x62order \x74ext-card-foreground \x68-full \x62order-none \x73hadow-xs \x62g-blue-50/\x350"}>
                  <div className={"\x66lex \x68-48 \x66lex-col \x69tems-center \x6austify-center \x70-6 \x74ext-center"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-gift \x6db-3 \x68-8 \x77-8 \x74ext-blue-500 \x64ark:\x74ext-blue-500/\x370"}>
                      <rect x="3" y="8" width="18" height="4" rx="1" />
                      <path d="M12 8v13" />
                      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
                    </svg>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-gray-900"}>Zenni Rewards</h3>
                    <p className={"\x6dt-1 \x74ext-sm \x74ext-gray-600 \x64ark:\x74ext-neutral-800"}>Earn points with every purchase</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x6dt-4 \x66lex \x6austify-center"}>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x73ize-8 \x74ouch-manipulation \x72ounded-full \x74op-1/\x32 \x72elative \x6ceft-auto \x6dr-2 \x74ranslate-y-0 \x64ark:\x74ext-neutral-400"} type="button" disabled>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-left \x73ize-4"}>
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
              <span className={"\x73r-only"}>Previous slide</span>
            </button>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x73ize-8 \x74ouch-manipulation \x72ounded-full \x74op-1/\x32 \x72elative \x72ight-auto \x6dl-2 \x74ranslate-y-0 \x64ark:\x74ext-neutral-400"} type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x73ize-4"}>
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
              <span className={"\x73r-only"}>Next slide</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFeaturedProducts() {
  return (
    <section className={"section-padding \x64ark:\x62g-neutral-800/\x380"}>
      <div className={"\x63ontainer \x6dx-auto"}>
        <div className={"\x6db-12 \x66lex \x69tems-center \x6austify-between"}>
          <div>
            <h2 className={"section-heading"}>Featured Products</h2>
            <p className={"section-description"}>Our most popular frames and lenses</p>
          </div>
          <a className={"\x68idden \x69tems-center \x66ont-medium \x74ext-primary \x68over:\x75nderline \x6dd:\x66lex \x64ark:\x74ext-brand-100/\x350"} href="/store">View All <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
        <div className={"\x67rid \x67rid-cols-1 \x67ap-6 \x73m:\x67rid-cols-2 \x6cg:\x67rid-cols-4 \x32xl:\x67rid-cols-5 \x32xl:\x67ap-4 \x33xl:\x67rid-cols-6"}>
          <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs group \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
            <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
              <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured" />
              <div className={"\x61bsolute \x69nset-0 \x7a-10 \x62g-linear-to-b \x66rom-transparent \x74o-black/\x330 \x6fpacity-0 \x74ransition-opacity \x64uration-300 \x67roup-hover:\x6fpacity-100 \x6cg:\x70ointer-events-none"}>
                <div className={"\x61bsolute \x72ight-0 \x62ottom-4 \x6ceft-0 \x66lex \x74ranslate-y-10 \x74ransform \x6austify-center \x73pace-x-2 \x74ransition-transform \x64uration-300 \x67roup-hover:\x74ranslate-y-0 \x6cg:\x70ointer-events-auto \x6cg:[&>*]:\x70ointer-events-auto"}>
                  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x73ize-10 \x63ursor-pointer \x72ounded-full"} type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-fullscreen \x73ize-5"}>
                      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                      <rect width="10" height="8" x="7" y="8" rx="1" />
                    </svg>
                  </button>
                  <a className={"\x66lex \x69tems-center \x6austify-center \x72ounded-full \x62g-white \x70-3 \x73hadow-md \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-featured?sku=TEST-FEATURED-01">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
                      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </a>
                  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-secondary \x74ext-secondary-foreground \x73hadow-xs \x68over:\x62g-secondary/\x380 \x73ize-9 \x63ursor-pointer \x74ransition-all"} type="button" id="bits-c6" data-state="closed" tabIndex={0}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-heart \x68-4 \x77-4 "}>
                      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                    </svg>
                    <span className={"\x73r-only"}>Add to wishlist</span>
                  </button>
                </div>
              </div>
              <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.\x35 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
            </div>
            <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
              <div className={"\x66lex \x66lex-col \x67ap-1"}>
                <div className={"\x66lex \x69tems-start \x6austify-between"}>
                  <div>
                    <a className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-featured?sku=TEST-FEATURED-01">
                      <h3 className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product featured</h3>
                    </a>
                    <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>Frames Unisex</h4>
                    <h5 className={"\x6db-2 \x74ext-xs \x66ont-bold"}>SKU: TEST-FEATURED-01</h5>
                    <p className={"\x74ext-xs"}>Color: Black</p>
                    <p className={"\x74ext-sm \x74ext-gray-500"}>Aspen</p>
                  </div>
                </div>
                <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                  <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}>GH₵29.99</p>
                  <button className={"\x72elative \x7a-10 \x72ounded-full \x70-2 \x68over:\x62g-gray-100 \x64ark:\x68over:\x62g-neutral-500/\x350"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart"}>
                      <circle cx="8" cy="21" r="1" />
                      <circle cx="19" cy="21" r="1" />
                      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"\x6dt-8 \x74ext-center \x6dd:\x68idden"}>
          <a className={"btn-primary \x69nline-flex \x69tems-center"} href="/store">View All Products <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x6dl-1"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFlashSalesPriceDrops() {
  return (
    <section className={"section-padding \x62g-secondary/\x330"}>
      <div className={"\x63ontainer \x6dx-auto"}>
        <div className={"\x6db-10 \x66lex \x69tems-end \x6austify-between"}>
          <div className={"\x6dax-w-2xl"}>
            <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x62g-primary \x74ext-primary-foreground \x68over:\x62g-primary/\x380 \x62order-transparent \x6db-4 \x66ont-bold \x74racking-wider \x75ppercase"}>Limited Time Deals</span>
            <h2 className={"\x74ext-3xl \x66ont-extrabold \x6dd:\x74ext-4xl"}>Flash Sales &amp; Price Drops</h2>
            <p className={"\x6dt-4 \x74ext-lg \x74ext-muted-foreground"}>Don't miss out on these exclusive discounts on your favorite health and wellness products.</p>
          </div>
          <a className={"\x68idden \x69tems-center \x67ap-2 \x66ont-bold \x74ext-primary \x68over:\x75nderline \x6dd:\x66lex"} href="/promotions">View All Offers <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-5 \x77-5"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
        <div className={"\x67rid \x67rid-cols-2 \x67ap-6 \x6dd:\x67rid-cols-3 \x6cg:\x67rid-cols-4 \x32xl:\x67rid-cols-5 \x32xl:\x67ap-4 \x33xl:\x67rid-cols-6"}>
          <div>
            <div className={"\x62order \x62g-card \x74ext-card-foreground \x73hadow-xs group \x61nimate-fade-in \x72elative \x6fverflow-hidden \x72ounded-xl \x74ransition-all \x64uration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
              <div className={"\x72elative \x61spect-square \x6fverflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
                <img referrerPolicy="no-referrer" className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
                <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-primary \x70x-2.\x35 \x70y-1 \x66ont-medium \x74ext-white \x64ark:\x62g-secondary/\x380 \x64ark:\x74ext-brand-50/\x390"}>Frame</span>
              </div>
              <div className={"\x62order \x62order-border/\x350 \x62g-white \x70-4 \x62ackdrop-blur-sm \x6cg:\x62ackdrop-blur-none \x32xl:\x70-3 \x64ark:\x62g-neutral-900"}>
                <div className={"\x66lex \x66lex-col \x67ap-1"}>
                  <div className={"\x66lex \x69tems-start \x6austify-between"}>
                    <div>
                      <a className={"\x74ransition-colors \x64uration-200 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-['']"} href="/products/test-product-discounted">
                        <h3 className={"\x6cine-clamp-1 \x66ont-semibold \x74ext-gray-900 \x63apitalize \x68over:\x75nderline \x68over:\x75nderline-offset-4 \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm \x64ark:\x62g-neutral-900 \x64ark:\x74ext-brand-100/\x370"}>test product discounted</h3>
                      </a>
                      <h4 className={"\x74ext-sm \x74ext-muted-foreground"}>Frames Unisex</h4>
                      <h5 className={"\x6db-2 \x74ext-xs \x66ont-medium"}>Available in 1 different variants</h5>
                      <p className={"\x74ext-xs"} />
                    </div>
                  </div>
                  <div className={"\x6dt-2 \x66lex \x69tems-center \x6austify-between"}>
                    <p className={"\x74ext-lg \x66ont-bold \x74ext-primary \x32xl:\x74ext-base \x64ark:\x74ext-brand-100/\x370"}><span className={"\x66ont-lighter \x74ext-sm"}>from</span> GH₵49.99</p>
                    <a className={"\x72elative \x7a-10 \x66lex \x69tems-center \x6austify-center \x72ounded-full \x62order \x62g-white \x70-3 \x74ransition-colors \x64uration-200 \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62g-secondary \x64ark:\x68over:\x62g-secondary/\x380"} href="/products/test-product-discounted">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"\x6dt-10 \x74ext-center \x6dd:\x68idden"}>
          <a className={"\x69nline-flex \x69tems-center \x67ap-2 \x66ont-bold \x74ext-primary \x68over:\x75nderline"} href="/promotions">View All Offers <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-5 \x77-5"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionExploreOurCollections() {
  return (
    <section className={"\x62g-gray-50 \x70x-4 \x70y-12 \x64ark:\x62g-zinc-900"}>
      <div className={"\x63ontainer \x6dx-auto"}>
        <h2 className={"section-heading \x6db-8"}>Explore Our Collections</h2>
        <div className={"\x72elative \x77-full"} role="region" aria-roledescription="carousel">
          <div className={"\x6fverflow-hidden"}>
            <div className={"\x66lex \x2dml-4"} style={{ transform: "translate3d(0px, 0px, 0px)" }}>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "e18c2-2-4" } as any)}>
                <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x72elative \x68-full \x6fverflow-hidden \x62order-none \x73hadow-xs"}>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-60 \x64ark:\x63ontrast-125"} src="/site-assets/1baf19bb36d19250.jpg" alt="Kaeden Bc Frames" />
                  </div>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full \x62g-linear-to-r \x66rom-black/\x385 \x66rom-0% \x74o-black/\x30 \x74o-100% \x64ark:\x66rom-black/\x380 \x64ark:\x66rom-40%"} style={{ background: "linear-gradient(90deg, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%)" }} />
                  <div className={"\x72elative \x7a-10 \x66lex \x68-56 \x66lex-col \x69tems-start \x6austify-center \x70-6 \x74ext-left"}>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-white \x64ark:\x74ext-gray-400"}>Kaeden Bc Frames</h3>
                    <p className={"\x6dt-1 \x6db-4 \x6cine-clamp-2 \x74ext-sm \x74ext-white/\x380 \x64ark:\x74ext-gray-300/\x385"}>Double the protection</p>
                    <div className={"\x6db-4"}>
                      <div className={"\x66lex \x69tems-center \x67ap-2"}>
                        <div className={"\x72ounded-full \x62g-white/\x320 \x70-1"}>
                          <div className={"\x66lex \x68-4 \x77-4 \x69tems-center \x6austify-center \x72ounded-full \x62g-white \x64ark:\x62g-zinc-900"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-2 \x77-2 \x74ext-black \x64ark:\x74ext-gray-400"}>
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                        <span className={"\x74ext-sm \x74ext-white \x64ark:\x74ext-gray-400"}>With both blue light and photochromic protection</span>
                      </div>
                    </div>
                    <div className={"\x6dt-auto"}>
                      <a className={"\x69nline-flex \x69tems-center \x67ap-2 \x72ounded-full \x62g-white \x70x-5 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-black \x74ransition-all \x64uration-300 \x68over:\x62g-gray-100 \x64ark:\x62g-gray-700 \x64ark:\x74ext-gray-300 \x64ark:\x68over:\x62g-gray-800"} href="https://affordablesgh.com/shop">Shop Now <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-3 \x77-3"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                    </div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "97616-2-4" } as any)}>
                <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x72elative \x68-full \x6fverflow-hidden \x62order-none \x73hadow-xs"}>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-60 \x64ark:\x63ontrast-125"} src="/site-assets/25c799d1c7f14b6d.png" alt="Test Slide Small 1" />
                  </div>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full \x62g-linear-to-r \x66rom-black/\x385 \x66rom-0% \x74o-black/\x30 \x74o-100% \x64ark:\x66rom-black/\x380 \x64ark:\x66rom-40%"} style={{ background: "linear-gradient(90deg, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%)" }} />
                  <div className={"\x72elative \x7a-10 \x66lex \x68-56 \x66lex-col \x69tems-start \x6austify-center \x70-6 \x74ext-left"}>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-white \x64ark:\x74ext-gray-400"}>Test Slide Small 1</h3>
                    <p className={"\x6dt-1 \x6db-4 \x6cine-clamp-2 \x74ext-sm \x74ext-white/\x380 \x64ark:\x74ext-gray-300/\x385"}>Seeded test slide.</p>
                    <div className={"\x6db-4"}>
                      <div className={"\x66lex \x69tems-center \x67ap-2"}>
                        <div className={"\x72ounded-full \x62g-white/\x320 \x70-1"}>
                          <div className={"\x66lex \x68-4 \x77-4 \x69tems-center \x6austify-center \x72ounded-full \x62g-white \x64ark:\x62g-zinc-900"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-2 \x77-2 \x74ext-black \x64ark:\x74ext-gray-400"}>
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                        <span className={"\x74ext-sm \x74ext-white \x64ark:\x74ext-gray-400"}>Test</span>
                      </div>
                    </div>
                    <div className={"\x6dt-auto"}>
                      <a className={"\x69nline-flex \x69tems-center \x67ap-2 \x72ounded-full \x62g-white \x70x-5 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-black \x74ransition-all \x64uration-300 \x68over:\x62g-gray-100 \x64ark:\x62g-gray-700 \x64ark:\x74ext-gray-300 \x64ark:\x68over:\x62g-gray-800"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-3 \x77-3"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                    </div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "41f87-2-4" } as any)}>
                <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x72elative \x68-full \x6fverflow-hidden \x62order-none \x73hadow-xs"}>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-60 \x64ark:\x63ontrast-125"} src="/site-assets/25c799d1c7f14b6d.png" alt="Test Slide Small 2" />
                  </div>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full \x62g-linear-to-r \x66rom-black/\x385 \x66rom-0% \x74o-black/\x30 \x74o-100% \x64ark:\x66rom-black/\x380 \x64ark:\x66rom-40%"} style={{ background: "linear-gradient(90deg, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%)" }} />
                  <div className={"\x72elative \x7a-10 \x66lex \x68-56 \x66lex-col \x69tems-start \x6austify-center \x70-6 \x74ext-left"}>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-white \x64ark:\x74ext-gray-400"}>Test Slide Small 2</h3>
                    <p className={"\x6dt-1 \x6db-4 \x6cine-clamp-2 \x74ext-sm \x74ext-white/\x380 \x64ark:\x74ext-gray-300/\x385"}>Seeded test slide.</p>
                    <div className={"\x6db-4"}>
                      <div className={"\x66lex \x69tems-center \x67ap-2"}>
                        <div className={"\x72ounded-full \x62g-white/\x320 \x70-1"}>
                          <div className={"\x66lex \x68-4 \x77-4 \x69tems-center \x6austify-center \x72ounded-full \x62g-white \x64ark:\x62g-zinc-900"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-2 \x77-2 \x74ext-black \x64ark:\x74ext-gray-400"}>
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                        <span className={"\x74ext-sm \x74ext-white \x64ark:\x74ext-gray-400"}>Test</span>
                      </div>
                    </div>
                    <div className={"\x6dt-auto"}>
                      <a className={"\x69nline-flex \x69tems-center \x67ap-2 \x72ounded-full \x62g-white \x70x-5 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-black \x74ransition-all \x64uration-300 \x68over:\x62g-gray-100 \x64ark:\x62g-gray-700 \x64ark:\x74ext-gray-300 \x64ark:\x68over:\x62g-gray-800"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-3 \x77-3"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                    </div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33"} {...({ key: "0f9c8-2-4" } as any)}>
                <div className={"\x72ounded-lg \x62order \x62g-card \x74ext-card-foreground \x72elative \x68-full \x6fverflow-hidden \x62order-none \x73hadow-xs"}>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-60 \x64ark:\x63ontrast-125"} src="/site-assets/25c799d1c7f14b6d.png" alt="Test Slide Small 3" />
                  </div>
                  <div className={"\x61bsolute \x69nset-0 \x68-full \x77-full \x62g-linear-to-r \x66rom-black/\x385 \x66rom-0% \x74o-black/\x30 \x74o-100% \x64ark:\x66rom-black/\x380 \x64ark:\x66rom-40%"} style={{ background: "linear-gradient(90deg, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%)" }} />
                  <div className={"\x72elative \x7a-10 \x66lex \x68-56 \x66lex-col \x69tems-start \x6austify-center \x70-6 \x74ext-left"}>
                    <h3 className={"\x74ext-xl \x66ont-bold \x74ext-white \x64ark:\x74ext-gray-400"}>Test Slide Small 3</h3>
                    <p className={"\x6dt-1 \x6db-4 \x6cine-clamp-2 \x74ext-sm \x74ext-white/\x380 \x64ark:\x74ext-gray-300/\x385"}>Seeded test slide.</p>
                    <div className={"\x6db-4"}>
                      <div className={"\x66lex \x69tems-center \x67ap-2"}>
                        <div className={"\x72ounded-full \x62g-white/\x320 \x70-1"}>
                          <div className={"\x66lex \x68-4 \x77-4 \x69tems-center \x6austify-center \x72ounded-full \x62g-white \x64ark:\x62g-zinc-900"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-2 \x77-2 \x74ext-black \x64ark:\x74ext-gray-400"}>
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                        <span className={"\x74ext-sm \x74ext-white \x64ark:\x74ext-gray-400"}>Test</span>
                      </div>
                    </div>
                    <div className={"\x6dt-auto"}>
                      <a className={"\x69nline-flex \x69tems-center \x67ap-2 \x72ounded-full \x62g-white \x70x-5 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-black \x74ransition-all \x64uration-300 \x68over:\x62g-gray-100 \x64ark:\x62g-gray-700 \x64ark:\x74ext-gray-300 \x64ark:\x68over:\x62g-gray-800"} href="/store">Shop now <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x68-3 \x77-3"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x6dt-4 \x66lex \x6austify-center"}>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x73ize-8 \x74ouch-manipulation \x72ounded-full \x74op-1/\x32 \x72elative \x6ceft-auto \x6dr-2 \x74ranslate-y-0"} type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-left \x73ize-4"}>
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
              <span className={"\x73r-only"}>Previous slide</span>
            </button>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x73ize-8 \x74ouch-manipulation \x72ounded-full \x74op-1/\x32 \x72elative \x72ight-auto \x6dl-2 \x74ranslate-y-0"} type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x73ize-4"}>
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
              <span className={"\x73r-only"}>Next slide</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionBestsellingProducts() {
  return (
    <section className={"\x62g-linear-to-r \x66rom-primary \x66rom-0% \x74o-brand \x70y-20 \x74ext-white \x64ark:\x66rom-transparent \x64ark:\x74o-zinc-950"}>
      <div className={"\x63ontainer \x6dx-auto \x70x-4"}>
        <div className={"\x6db-12 \x66lex \x66lex-col \x69tems-start \x6austify-between \x6dd:\x66lex-row \x6dd:\x69tems-center"}>
          <div className={"\x6db-6 \x66lex \x69tems-center \x67ap-3 \x6dd:\x6db-0"}>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-award \x74ext-yellow-300 \x64ark:\x74ext-yellow-300/\x370"}>
              <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
              <circle cx="12" cy="8" r="6" />
            </svg>
            <div>
              <h2 className={"\x74ext-3xl \x66ont-bold \x74ext-gray-300 \x64ark:\x74ext-brand-100/\x370"}>Bestselling Products</h2>
              <p className={"\x6dt-0 \x74ext-gray-400 \x64ark:\x74ext-brand-100/\x350"}>Our highest-rated frames loved by customers</p>
            </div>
          </div>
          <a className={"\x66lex \x69tems-center \x67ap-2 \x72ounded-full \x62g-white/\x320 \x70x-5 \x70y-2.\x35 \x74ext-white \x62ackdrop-blur-xs \x74ransition-all \x64uration-300 \x68over:\x62g-white/\x330"} href="/store">View All <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
        <div className={"\x72elative \x77-full"} role="region" aria-roledescription="carousel" data-site-import-carousel-root="1">
          <div className={"\x6fverflow-hidden"}>
            <div className={"\x66lex \x2dml-4 \x32xl:\x2dml-3"} style={{ transform: "translate3d(0px, 0px, 0px)" }}>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33 \x32xl:\x62asis-1/\x35 \x32xl:\x70l-3 \x33xl:\x62asis-1/\x36"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "f78a4-2-4" } as any)}>
                <div className={"\x62order \x74ext-card-foreground \x73hadow-xs \x72elative \x68-full \x6fverflow-hidden \x72ounded-xl \x62order-none \x62g-white/\x310 \x62ackdrop-blur-md"}>
                  <div className={"\x72elative \x61spect-4/\x33 \x6fverflow-hidden \x32xl:\x61spect-[\x33/\x32]"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-700 \x68over:\x73cale-110 \x64ark:\x62rightness-70 \x64ark:\x63ontrast-115"} src="/site-assets/19274f1ecef70ea7.jpg" alt="gavyn-sunnies-602600" />
                    <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-yellow-500 \x66ont-semibold \x74ext-black \x68over:\x74ext-white"}>Bestseller</span>
                    <div className={"\x61bsolute \x72ight-3 \x62ottom-3 \x66lex \x67ap-2"}>
                      <div className={"\x66lex \x69tems-center \x67ap-1 \x72ounded-full \x62g-white/\x380 \x70x-2.\x35 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-primary \x62ackdrop-blur-xs \x64ark:\x62g-stone-700/\x380"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#FFD700" /></svg> 3.8</div>
                    </div>
                  </div>
                  <div className={"\x70-5 \x32xl:\x70-3.\x35"}>
                    <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between \x67ap-2"}>
                      <div>
                        <h3 className={"\x6cine-clamp-1 \x74ext-lg \x66ont-bold \x74ext-white \x63apitalize \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm"}>gavyn sunnies</h3>
                        <h5 className={"\x74ext-xs \x74ext-white"}>SUGAVY-2349-NIL</h5>
                      </div>
                      <p className={"\x74ext-lg \x66ont-bold \x74ext-yellow-300 \x32xl:\x74ext-base \x64ark:\x74ext-yellow-400/\x370"}>GH₵145.00</p>
                    </div>
                    <div className={"\x6dt-4 \x66lex \x67ap-2"}><a className={"\x66lex-1 \x72ounded-lg \x62g-white/\x320 \x70y-2 \x74ext-center \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62g-white/\x330 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-[''] \x32xl:\x70y-1.\x35 \x32xl:\x74ext-sm"} href="/products/gavyn-sunnies-602600?sku=SUGAVY-2349-NIL">View Details</a> <button className={"\x72elative \x7a-10 \x72ounded-lg \x62g-white \x70x-4 \x70y-2 \x74ext-primary \x74ransition-colors \x64uration-300 \x68over:\x62g-primary-foreground \x64ark:\x62g-stone-700/\x380 \x64ark:\x68over:\x62g-stone-600/\x390"} aria-label="Add to cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-primary"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg></button></div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33 \x32xl:\x62asis-1/\x35 \x32xl:\x70l-3 \x33xl:\x62asis-1/\x36"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "ad4e5-2-4" } as any)}>
                <div className={"\x62order \x74ext-card-foreground \x73hadow-xs \x72elative \x68-full \x6fverflow-hidden \x72ounded-xl \x62order-none \x62g-white/\x310 \x62ackdrop-blur-md"}>
                  <div className={"\x72elative \x61spect-4/\x33 \x6fverflow-hidden \x32xl:\x61spect-[\x33/\x32]"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-700 \x68over:\x73cale-110 \x64ark:\x62rightness-70 \x64ark:\x63ontrast-115"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test-product-in-stock" />
                    <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-yellow-500 \x66ont-semibold \x74ext-black \x68over:\x74ext-white"}>Bestseller</span>
                    <div className={"\x61bsolute \x72ight-3 \x62ottom-3 \x66lex \x67ap-2"}>
                      <div className={"\x66lex \x69tems-center \x67ap-1 \x72ounded-full \x62g-white/\x380 \x70x-2.\x35 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-primary \x62ackdrop-blur-xs \x64ark:\x62g-stone-700/\x380"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#FFD700" /></svg> 4.1</div>
                    </div>
                  </div>
                  <div className={"\x70-5 \x32xl:\x70-3.\x35"}>
                    <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between \x67ap-2"}>
                      <div>
                        <h3 className={"\x6cine-clamp-1 \x74ext-lg \x66ont-bold \x74ext-white \x63apitalize \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm"}>test product in stock</h3>
                        <h5 className={"\x74ext-xs \x74ext-white"}>TEST-IN-STOCK-01</h5>
                        <p className={"\x74ext-sm \x74ext-white/\x370"}>Aspen</p>
                      </div>
                      <p className={"\x74ext-lg \x66ont-bold \x74ext-yellow-300 \x32xl:\x74ext-base \x64ark:\x74ext-yellow-400/\x370"}>GH₵29.99</p>
                    </div>
                    <div className={"\x6dt-4 \x66lex \x67ap-2"}><a className={"\x66lex-1 \x72ounded-lg \x62g-white/\x320 \x70y-2 \x74ext-center \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62g-white/\x330 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-[''] \x32xl:\x70y-1.\x35 \x32xl:\x74ext-sm"} href="/products/test-product-in-stock?sku=TEST-IN-STOCK-01">View Details</a> <button className={"\x72elative \x7a-10 \x72ounded-lg \x62g-white \x70x-4 \x70y-2 \x74ext-primary \x74ransition-colors \x64uration-300 \x68over:\x62g-primary-foreground \x64ark:\x62g-stone-700/\x380 \x64ark:\x68over:\x62g-stone-600/\x390"} aria-label="Add to cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-primary"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg></button></div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33 \x32xl:\x62asis-1/\x35 \x32xl:\x70l-3 \x33xl:\x62asis-1/\x36"} style={{ transform: "translate3d(0px, 0px, 0px)" }} {...({ key: "3baa41-2-4" } as any)}>
                <div className={"\x62order \x74ext-card-foreground \x73hadow-xs \x72elative \x68-full \x6fverflow-hidden \x72ounded-xl \x62order-none \x62g-white/\x310 \x62ackdrop-blur-md"}>
                  <div className={"\x72elative \x61spect-4/\x33 \x6fverflow-hidden \x32xl:\x61spect-[\x33/\x32]"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-700 \x68over:\x73cale-110 \x64ark:\x62rightness-70 \x64ark:\x63ontrast-115"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test-product-discounted" />
                    <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-yellow-500 \x66ont-semibold \x74ext-black \x68over:\x74ext-white"}>Bestseller</span>
                    <div className={"\x61bsolute \x72ight-3 \x62ottom-3 \x66lex \x67ap-2"}>
                      <div className={"\x66lex \x69tems-center \x67ap-1 \x72ounded-full \x62g-white/\x380 \x70x-2.\x35 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-primary \x62ackdrop-blur-xs \x64ark:\x62g-stone-700/\x380"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#FFD700" /></svg> 3.8</div>
                    </div>
                  </div>
                  <div className={"\x70-5 \x32xl:\x70-3.\x35"}>
                    <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between \x67ap-2"}>
                      <div>
                        <h3 className={"\x6cine-clamp-1 \x74ext-lg \x66ont-bold \x74ext-white \x63apitalize \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm"}>test product discounted</h3>
                        <h5 className={"\x74ext-xs \x74ext-white"}>TEST-DISCOUNTED-01</h5>
                        <p className={"\x74ext-sm \x74ext-white/\x370"}>Aspen</p>
                      </div>
                      <p className={"\x74ext-lg \x66ont-bold \x74ext-yellow-300 \x32xl:\x74ext-base \x64ark:\x74ext-yellow-400/\x370"}>GH₵49.99</p>
                    </div>
                    <div className={"\x6dt-4 \x66lex \x67ap-2"}><a className={"\x66lex-1 \x72ounded-lg \x62g-white/\x320 \x70y-2 \x74ext-center \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62g-white/\x330 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-[''] \x32xl:\x70y-1.\x35 \x32xl:\x74ext-sm"} href="/products/test-product-discounted?sku=TEST-DISCOUNTED-01">View Details</a> <button className={"\x72elative \x7a-10 \x72ounded-lg \x62g-white \x70x-4 \x70y-2 \x74ext-primary \x74ransition-colors \x64uration-300 \x68over:\x62g-primary-foreground \x64ark:\x62g-stone-700/\x380 \x64ark:\x68over:\x62g-stone-600/\x390"} aria-label="Add to cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-primary"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg></button></div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33 \x32xl:\x62asis-1/\x35 \x32xl:\x70l-3 \x33xl:\x62asis-1/\x36"} {...({ key: "9d3d01-2-4" } as any)}>
                <div className={"\x62order \x74ext-card-foreground \x73hadow-xs \x72elative \x68-full \x6fverflow-hidden \x72ounded-xl \x62order-none \x62g-white/\x310 \x62ackdrop-blur-md"}>
                  <div className={"\x72elative \x61spect-4/\x33 \x6fverflow-hidden \x32xl:\x61spect-[\x33/\x32]"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-700 \x68over:\x73cale-110 \x64ark:\x62rightness-70 \x64ark:\x63ontrast-115"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test-product-featured" />
                    <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-yellow-500 \x66ont-semibold \x74ext-black \x68over:\x74ext-white"}>Bestseller</span>
                    <div className={"\x61bsolute \x72ight-3 \x62ottom-3 \x66lex \x67ap-2"}>
                      <div className={"\x66lex \x69tems-center \x67ap-1 \x72ounded-full \x62g-white/\x380 \x70x-2.\x35 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-primary \x62ackdrop-blur-xs \x64ark:\x62g-stone-700/\x380"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#FFD700" /></svg> 4.1</div>
                    </div>
                  </div>
                  <div className={"\x70-5 \x32xl:\x70-3.\x35"}>
                    <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between \x67ap-2"}>
                      <div>
                        <h3 className={"\x6cine-clamp-1 \x74ext-lg \x66ont-bold \x74ext-white \x63apitalize \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm"}>test product featured</h3>
                        <h5 className={"\x74ext-xs \x74ext-white"}>TEST-FEATURED-01</h5>
                        <p className={"\x74ext-sm \x74ext-white/\x370"}>Aspen</p>
                      </div>
                      <p className={"\x74ext-lg \x66ont-bold \x74ext-yellow-300 \x32xl:\x74ext-base \x64ark:\x74ext-yellow-400/\x370"}>GH₵29.99</p>
                    </div>
                    <div className={"\x6dt-4 \x66lex \x67ap-2"}><a className={"\x66lex-1 \x72ounded-lg \x62g-white/\x320 \x70y-2 \x74ext-center \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62g-white/\x330 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-[''] \x32xl:\x70y-1.\x35 \x32xl:\x74ext-sm"} href="/products/test-product-featured?sku=TEST-FEATURED-01">View Details</a> <button className={"\x72elative \x7a-10 \x72ounded-lg \x62g-white \x70x-4 \x70y-2 \x74ext-primary \x74ransition-colors \x64uration-300 \x68over:\x62g-primary-foreground \x64ark:\x62g-stone-700/\x380 \x64ark:\x68over:\x62g-stone-600/\x390"} aria-label="Add to cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-primary"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg></button></div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33 \x32xl:\x62asis-1/\x35 \x32xl:\x70l-3 \x33xl:\x62asis-1/\x36"} {...({ key: "ac4c1-2-4" } as any)}>
                <div className={"\x62order \x74ext-card-foreground \x73hadow-xs \x72elative \x68-full \x6fverflow-hidden \x72ounded-xl \x62order-none \x62g-white/\x310 \x62ackdrop-blur-md"}>
                  <div className={"\x72elative \x61spect-4/\x33 \x6fverflow-hidden \x32xl:\x61spect-[\x33/\x32]"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-700 \x68over:\x73cale-110 \x64ark:\x62rightness-70 \x64ark:\x63ontrast-115"} src="/site-assets/ed39e23d9e20c1e2.png" alt="test-product-alpha" srcSet="/site-assets/ed39e23d9e20c1e2.png 405w" sizes="400px" />
                    <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-yellow-500 \x66ont-semibold \x74ext-black \x68over:\x74ext-white"}>Bestseller</span>
                    <div className={"\x61bsolute \x72ight-3 \x62ottom-3 \x66lex \x67ap-2"}>
                      <div className={"\x66lex \x69tems-center \x67ap-1 \x72ounded-full \x62g-white/\x380 \x70x-2.\x35 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-primary \x62ackdrop-blur-xs \x64ark:\x62g-stone-700/\x380"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#FFD700" /></svg> 4.0</div>
                    </div>
                  </div>
                  <div className={"\x70-5 \x32xl:\x70-3.\x35"}>
                    <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between \x67ap-2"}>
                      <div>
                        <h3 className={"\x6cine-clamp-1 \x74ext-lg \x66ont-bold \x74ext-white \x63apitalize \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm"}>Test Product Alpha</h3>
                        <h5 className={"\x74ext-xs \x74ext-white"}>TEST-ALPHA-001</h5>
                        <p className={"\x74ext-sm \x74ext-white/\x370"}>Test Brand</p>
                      </div>
                      <p className={"\x74ext-lg \x66ont-bold \x74ext-yellow-300 \x32xl:\x74ext-base \x64ark:\x74ext-yellow-400/\x370"}>GH₵29.99</p>
                    </div>
                    <div className={"\x6dt-4 \x66lex \x67ap-2"}><a className={"\x66lex-1 \x72ounded-lg \x62g-white/\x320 \x70y-2 \x74ext-center \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62g-white/\x330 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-[''] \x32xl:\x70y-1.\x35 \x32xl:\x74ext-sm"} href="/products/test-product-alpha?sku=TEST-ALPHA-001">View Details</a> <button className={"\x72elative \x7a-10 \x72ounded-lg \x62g-white \x70x-4 \x70y-2 \x74ext-primary \x74ransition-colors \x64uration-300 \x68over:\x62g-primary-foreground \x64ark:\x62g-stone-700/\x380 \x64ark:\x68over:\x62g-stone-600/\x390"} aria-label="Add to cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-primary"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg></button></div>
                  </div>
                </div>
              </div>
              <div role="group" aria-roledescription="slide" className={"\x6din-w-0 \x73hrink-0 \x67row-0 \x62asis-full \x70l-4 \x6dd:\x62asis-1/\x32 \x6cg:\x62asis-1/\x33 \x32xl:\x62asis-1/\x35 \x32xl:\x70l-3 \x33xl:\x62asis-1/\x36"} {...({ key: "bcce3-2-4" } as any)}>
                <div className={"\x62order \x74ext-card-foreground \x73hadow-xs \x72elative \x68-full \x6fverflow-hidden \x72ounded-xl \x62order-none \x62g-white/\x310 \x62ackdrop-blur-md"}>
                  <div className={"\x72elative \x61spect-4/\x33 \x6fverflow-hidden \x32xl:\x61spect-[\x33/\x32]"}>
                    <img className={"\x68-full \x77-full \x6fbject-cover \x74ext-xs \x74ransition-transform \x64uration-700 \x68over:\x73cale-110 \x64ark:\x62rightness-70 \x64ark:\x63ontrast-115"} src="/site-assets/c68bdfc5b099cee4.jpg" alt="quavo-frames-824191" />
                    <span className={"\x66ocus:\x72ing-ring \x69nline-flex \x69tems-center \x72ounded-full \x62order \x70x-2.\x35 \x70y-0.\x35 \x74ext-xs \x74ransition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 \x68over:\x62g-primary/\x380 \x62order-transparent \x61bsolute \x74op-3 \x72ight-3 \x62g-yellow-500 \x66ont-semibold \x74ext-black \x68over:\x74ext-white"}>Bestseller</span>
                    <div className={"\x61bsolute \x72ight-3 \x62ottom-3 \x66lex \x67ap-2"}>
                      <div className={"\x66lex \x69tems-center \x67ap-1 \x72ounded-full \x62g-white/\x380 \x70x-2.\x35 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-primary \x62ackdrop-blur-xs \x64ark:\x62g-stone-700/\x380"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#FFD700" /></svg> 4.1</div>
                    </div>
                  </div>
                  <div className={"\x70-5 \x32xl:\x70-3.\x35"}>
                    <div className={"\x6db-3 \x66lex \x69tems-start \x6austify-between \x67ap-2"}>
                      <div>
                        <h3 className={"\x6cine-clamp-1 \x74ext-lg \x66ont-bold \x74ext-white \x63apitalize \x32xl:\x6cine-clamp-2 \x32xl:\x6din-h-[\x32lh] \x32xl:\x74ext-sm"}>quavo frames</h3>
                        <h5 className={"\x74ext-xs \x74ext-white"}>TEQUAV-5234-NIL</h5>
                      </div>
                      <p className={"\x74ext-lg \x66ont-bold \x74ext-yellow-300 \x32xl:\x74ext-base \x64ark:\x74ext-yellow-400/\x370"}>GH₵185.00</p>
                    </div>
                    <div className={"\x6dt-4 \x66lex \x67ap-2"}><a className={"\x66lex-1 \x72ounded-lg \x62g-white/\x320 \x70y-2 \x74ext-center \x74ext-white \x74ransition-colors \x64uration-300 \x68over:\x62g-white/\x330 \x6cg:\x61fter:\x61bsolute \x6cg:\x61fter:\x69nset-0 \x6cg:\x61fter:\x63ontent-[''] \x32xl:\x70y-1.\x35 \x32xl:\x74ext-sm"} href="/products/quavo-frames-824191?sku=TEQUAV-5234-NIL">View Details</a> <button className={"\x72elative \x7a-10 \x72ounded-lg \x62g-white \x70x-4 \x70y-2 \x74ext-primary \x74ransition-colors \x64uration-300 \x68over:\x62g-primary-foreground \x64ark:\x62g-stone-700/\x380 \x64ark:\x68over:\x62g-stone-600/\x390"} aria-label="Add to cart"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-shopping-cart \x74ext-primary"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg></button></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x6dt-8 \x68idden \x6austify-end \x67ap-2 \x6dd:\x66lex"}>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x73ize-8 \x74ouch-manipulation \x72ounded-full \x74op-1/\x32 \x2dtranslate-y-1/\x32 \x72elative \x72ight-auto \x2dleft-0 \x62order-none \x62g-white/\x320 \x74ext-white \x68over:\x62g-white/\x330"} type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-left \x73ize-4"}>
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
              <span className={"\x73r-only"}>Previous slide</span>
            </button>
            <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x73ize-8 \x74ouch-manipulation \x72ounded-full \x74op-1/\x32 \x2dtranslate-y-1/\x32 \x72elative \x2dright-0 \x6ceft-auto \x62order-none \x62g-white/\x320 \x74ext-white \x68over:\x62g-white/\x330"} type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right \x73ize-4"}>
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
              <span className={"\x73r-only"}>Next slide</span>
            </button>
          </div>
        </div>
        <div className={"\x6dt-10 \x66lex \x6austify-center \x6dd:\x68idden"}>
          <a className={"\x66lex \x69tems-center \x67ap-2 \x72ounded-full \x62g-white/\x320 \x70x-5 \x70y-2.\x35 \x74ext-white \x62ackdrop-blur-xs \x74ransition-all \x64uration-300 \x68over:\x62g-white/\x330"} href="/store">View All Products <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-arrow-right"}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionAffordablesGh() {
  return (
    <section className={"\x62order-t \x62order-gray-100 \x62g-gray-50 \x70x-4 \x70y-16 \x64ark:\x62order-neutral-800 \x64ark:\x62g-neutral-800/\x380"}>
      <div className={"\x63ontainer \x6dx-auto"}>
        <div className={"\x67rid \x67rid-cols-1 \x69tems-center \x67ap-10 \x6dd:\x67rid-cols-2"}>
          <div className={"\x73pace-y-6"}>
            <h2 className={"section-heading \x74ext-4xl"}>@affordables__gh</h2>
            <p className={"section-description"}>Follow us on social for the latest trends and tag #affordables__gh in your new eyewear!</p>
            <a className={"\x69nline-block \x72ounded-full \x62order-2 \x62order-primary \x70x-8 \x70y-3 \x66ont-medium \x74ext-primary \x74ransition-colors \x68over:\x62g-primary \x68over:\x74ext-white \x64ark:\x62order-gray-700 \x64ark:\x74ext-gray-400 \x64ark:\x68over:\x62g-gray-800 \x64ark:\x68over:\x74ext-white"} href="/store">Shop the look</a>
          </div>
          <div className={"\x67rid \x68-[\x3600px] \x67rid-cols-3 \x67ap-3"}>
            <div className={"group \x72elative \x63ol-span-2 \x72ow-span-2 \x6fverflow-hidden \x72ounded-lg"}>
              <img src="/site-assets/e5be2e4611ce693f.avif" alt="Customer wearing glasses" className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-80 \x64ark:\x63ontrast-105"} />
              <div className={"\x61bsolute \x72ight-0 \x62ottom-0 \x6ceft-0 \x74ranslate-y-full \x74ransform \x62g-white/\x380 \x70-3 \x62ackdrop-blur-xs \x74ransition-transform \x64uration-300 \x67roup-hover:\x74ranslate-y-0 \x64ark:\x62g-black/\x350"}>
                <p className={"\x74ext-center \x66ont-medium"}>Lowen</p>
              </div>
              <div className={"\x61bsolute \x72ight-4 \x62ottom-4"}>
                <p className={"\x72ounded-full \x62g-black/\x350 \x70x-2 \x70y-1 \x74ext-sm \x66ont-medium \x74ext-white \x62ackdrop-blur-xs"}>@affordables__gh</p>
              </div>
            </div>
            <div className={"group \x72elative \x6fverflow-hidden \x72ounded-lg"}>
              <img src="/site-assets/ed09a853ba0bb993.avif" alt="Customer Michael wearing Leo Square Frames" className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-80 \x64ark:\x63ontrast-105"} />
              <div className={"\x61bsolute \x69nset-0 \x62g-black/\x320 \x6fpacity-0 \x74ransition-opacity \x64uration-300 \x67roup-hover:\x6fpacity-100"} />
            </div>
            <div className={"group \x72elative \x6fverflow-hidden \x72ounded-lg"}>
              <img src="/site-assets/19577ae2207c4772.avif" alt="Customer Emma wearing Kira Round Frames" className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-80 \x64ark:\x63ontrast-105"} />
              <div className={"\x61bsolute \x69nset-0 \x62g-black/\x320 \x6fpacity-0 \x74ransition-opacity \x64uration-300 \x67roup-hover:\x6fpacity-100"} />
            </div>
            <div className={"group \x72elative \x6fverflow-hidden \x72ounded-lg"}>
              <img src="/site-assets/88a6b7b99ef7199e.avif" alt="Customer Sarah wearing Asena Designer Frames" className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-80 \x64ark:\x63ontrast-105"} />
              <div className={"\x61bsolute \x69nset-0 \x62g-black/\x320 \x6fpacity-0 \x74ransition-opacity \x64uration-300 \x67roup-hover:\x6fpacity-100"} />
            </div>
            <div className={"group \x72elative \x6fverflow-hidden \x72ounded-lg"}>
              <img src="/site-assets/0831f9675d898ffb.avif" alt="Customer David wearing Claire Blue Light Glasses" className={"\x68-full \x77-full \x6fbject-cover \x64ark:\x62rightness-80 \x64ark:\x63ontrast-105"} />
              <div className={"\x61bsolute \x69nset-0 \x62g-black/\x320 \x6fpacity-0 \x74ransition-opacity \x64uration-300 \x67roup-hover:\x6fpacity-100"} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhyChooseUs() {
  return (
    <section className={"section-padding \x62g-linear-to-t \x66rom-primary \x66rom-40% \x74o-gray-200 \x74o-40% \x70y-20 \x74ext-white \x64ark:\x66rom-stone-950 \x64ark:\x74o-zinc-900 \x64ark:\x70t-10"}>
      <div className={"\x63ontainer \x6dx-auto"}>
        <div className={"\x6db-12 \x74ext-center"}>
          <h2 className={"section-heading"}>Why Choose Us</h2>
          <p className={"section-description"}>We are committed to providing the best eyewear experience with premium products and exceptional service</p>
        </div>
        <div className={"\x67rid \x67rid-cols-1 \x67ap-8 \x6dd:\x67rid-cols-2 \x6cg:\x67rid-cols-4"}>
          <div className={"\x72ounded-xl \x62order \x62order-gray-100 \x62g-white \x70-6 \x73hadow-xs \x74ransition-shadow \x64uration-300 \x68over:\x73hadow-xl \x64ark:\x62order-zinc-700 \x64ark:\x62g-zinc-800"}>
            <div className={"\x6db-4"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-check-big \x77-12 \x68-12 \x74ext-primary \x64ark:\x74ext-gray-400"}>
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
            </div>
            <h3 className={"\x6db-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-200"}>Quality Guaranteed</h3>
            <p className={"\x74ext-gray-600 \x64ark:\x74ext-gray-400"}>All our products are made with premium materials and undergo rigorous quality checks.</p>
          </div>
          <div className={"\x72ounded-xl \x62order \x62order-gray-100 \x62g-white \x70-6 \x73hadow-xs \x74ransition-shadow \x64uration-300 \x68over:\x73hadow-xl \x64ark:\x62order-zinc-700 \x64ark:\x62g-zinc-800"}>
            <div className={"\x6db-4"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-package \x77-12 \x68-12 \x74ext-primary \x64ark:\x74ext-gray-400"}>
                <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
                <path d="M12 22V12" />
                <polyline points="3.29 7 12 12 20.71 7" />
                <path d="m7.5 4.27 9 5.15" />
              </svg>
            </div>
            <h3 className={"\x6db-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-200"}>Delivery to Your Door</h3>
            <p className={"\x74ext-gray-600 \x64ark:\x74ext-gray-400"}>Delivery is priced by your location at checkout, and free with promo codes. Fast and secure.</p>
          </div>
          <div className={"\x72ounded-xl \x62order \x62order-gray-100 \x62g-white \x70-6 \x73hadow-xs \x74ransition-shadow \x64uration-300 \x68over:\x73hadow-xl \x64ark:\x62order-zinc-700 \x64ark:\x62g-zinc-800"}>
            <div className={"\x6db-4"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-heart \x77-12 \x68-12 \x74ext-primary \x64ark:\x74ext-gray-400"}>
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </div>
            <h3 className={"\x6db-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-200"}>Customer Satisfaction</h3>
            <p className={"\x74ext-gray-600 \x64ark:\x74ext-gray-400"}>30-day return policy with 100% money-back guarantee if you're not satisfied.</p>
          </div>
          <div className={"\x72ounded-xl \x62order \x62order-gray-100 \x62g-white \x70-6 \x73hadow-xs \x74ransition-shadow \x64uration-300 \x68over:\x73hadow-xl \x64ark:\x62order-zinc-700 \x64ark:\x62g-zinc-800"}>
            <div className={"\x6db-4"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-clock \x77-12 \x68-12 \x74ext-primary \x64ark:\x74ext-gray-400"}>
                <path d="M12 6v6l4 2" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
            <h3 className={"\x6db-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-200"}>Fast Service</h3>
            <p className={"\x74ext-gray-600 \x64ark:\x74ext-gray-400"}>Quick turnaround on prescriptions and adjustments with our expert technicians.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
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
