import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/products.test-product-featured.css?raw";

export const Route = createFileRoute("/products_/test-product-featured")({
  head: () => ({ meta: [{ title: "test product featured — Affordables" }] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const [activeSlide2, setActiveSlide2] = useState(0);
  const [activeSlide3, setActiveSlide3] = useState(0);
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
{activeSlide3 === 0 && <Fragment key={0}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(0px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 1 && <Fragment key={1}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-145.99px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 2 && <Fragment key={2}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-583.97px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 3 && <Fragment key={3}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-584px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
</>);
  const carouselContent1 = (<>
{activeSlide3 === 0 && <Fragment key={0}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-145.99px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 1 && <Fragment key={1}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-145.99px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 2 && <Fragment key={2}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-583.97px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 3 && <Fragment key={3}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-584px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
</>);
  const carouselContent2 = (<>
{activeSlide3 === 0 && <Fragment key={0}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-583.97px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 1 && <Fragment key={1}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-145.99px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 2 && <Fragment key={2}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-583.97px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 3 && <Fragment key={3}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-584px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
</>);
  const carouselContent3 = (<>
{activeSlide3 === 0 && <Fragment key={0}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-584px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 1 && <Fragment key={1}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-145.99px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 2 && <Fragment key={2}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-583.97px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
{activeSlide3 === 3 && <Fragment key={3}>
<div className="overflow-hidden">
  <div className="flex -ml-4" style={{ transform: "translate3d(-584px, 0px, 0px)" }}>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "97616-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product low stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "0f9c8-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png" alt="test product no image" srcSet="/site-assets/a1aae9dae18f000a-6aa1e1da04e047473ac98cd9754ecf6e.png 274w" sizes="150px" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "215611-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product variants" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "a02c21-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product discounted" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "c15c31-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product long text" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/4" role="group" aria-roledescription="slide" {...({ key: "ad4e5-2-4" } as any)}>
      <div className={"\x62order \x62g-card text-card-foreground \x73hadow-xs group relative overflow-hidden rounded-xl transition-all duration-300 \x68over:\x74ranslate-y-[\x2d5px] \x68over:\x62order \x68over:\x62order-gray-400/\x350 \x68over:\x73hadow-lg"}>
        <div className={"relative aspect-square overflow-hidden \x32xl:\x61spect-[\x34/\x33]"}>
          <img className={"h-full w-full object-cover text-xs transition-transform duration-500 \x67roup-hover:\x73cale-110 \x64ark:\x62rightness-50 \x64ark:\x63ontrast-125 [&]:max-w-none"} referrerPolicy="no-referrer" src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product in stock" />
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
                <h5 className="mb-2 text-xs font-medium">Available in  different variants</h5>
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
    </div>
  </div>
</div>
<div className="mt-4 flex justify-end gap-2">
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -left-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + -1 + 4) % 4); }} data-slot="button" type="button">
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span className={"\x73r-only"}>Previous slide</span>
  </button>
  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-8 touch-manipulation rounded-full top-1/2 static -right-0 \x74ranslate-y-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide3(index => (index + 1 + 4) % 4); }} data-slot="button" type="button" disabled>
    <svg className="lucide-icon lucide size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span className={"\x73r-only"}>Next slide</span>
  </button>
</div>
</Fragment>}
</>);
  const carouselContent4 = (<>
{activeSlide2 === 0 && <Fragment key={0}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
<div className={"flex min-h-screen flex-col bg-white \x64ark:\x62g-stone-950"}>
  <header className={"app-fixed-top fixed top-0 right-0 left-0 z-50 min-h-20 transition-[height] duration-300  \x62g-black/\x330 py-5 text-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-website-chrome="" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer mx-auto flex items-center justify-between px-4"}>
      <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white z-50"} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
      <nav className={"hidden items-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"hidden items-center \x73pace-x-4 \x6dd:\x66lex"}><button className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} type="button" aria-label="Search" title="Search (Ctrl+K)" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg className="lucide-icon lucide lucide-search text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg className="lucide-icon lucide lucide-user text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 relative transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg className="lucide-icon lucide lucide-shopping-cart text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs size-9 group bg-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] rounded-full p-2 text-white \x68over:\x62g-white/\x315 transition-colors"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg className={"lucide-icon lucide h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg className={"lucide-icon lucide absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"z-50 rounded-full p-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 transition-colors"} aria-label="Open menu" aria-expanded="false" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg className="lucide-icon lucide text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  </header>
  <main className="grow" data-app-page-main="">
    <div className="hidden">[object Object]
      [object Object]</div>
    <main className="grow pt-20">
      <div className="bg-gray-50 py-4" data-website-chrome="">
        <div className={"\x63ontainer mx-auto px-4"}>
          <div className="flex items-center text-sm text-gray-600"><a className="hover:text-primary" href="/">Home</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <a className="hover:text-primary" href="/store">Store</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <span className="font-medium text-primary capitalize">test product featured</span></div>
        </div>
      </div>
      <div className={"\x63ontainer mx-auto px-4 py-8"}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className={"\x73pace-y-4"}>
            <div className={"flex aspect-square items-center justify-center overflow-hidden rounded-xl \x62order bg-black"}>
              <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured" />
            </div>
            <div className="scrollbar-visible flex gap-2 overflow-x-auto">
              <div className={"flex aspect-square max-w-40 min-w-40 cursor-pointer items-center justify-center overflow-hidden rounded-lg \x62order \x72ing-2 \x72ing-primary"} role="button" tabIndex={0}>
                <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured - image 1" />
              </div>
            </div>
          </div>
          <div className={"flex flex-col \x73pace-y-6"}>
            <div>
              <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order px-2.5 py-0.5 text-xs font-semibold transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 text-foreground mb-2 ml-2"}>Popular</span>
              <h1 className="pt-4 text-3xl font-bold capitalize">test product featured</h1>
            </div>
            <div className={"\x73pace-y-1"}>
              <p className="text-sm text-muted-foreground">Category: Frames Unisex (Frame)</p>
              <p className="text-sm text-muted-foreground">Brand: Aspen</p>
            </div>
            <div>
              <p className="mb-2">Seeded test product for checking the store pages.</p>
            </div>
            <div className={"\x73pace-y-6"}>
              <div className={"\x73pace-y-4"}>
                <div className={"flex \x69tems-center-safe \x73pace-x-4"}>
                  <div className="text-sm font-medium capitalize">color</div>
                  <div className="flex flex-wrap gap-2">
                    <button className={"rounded-full \x62order px-3 py-1.5 text-sm capitalize transition \x62order-border \x62g-background text-foreground"} type="button" aria-pressed="false" aria-disabled="false" title="black">black</button>
                  </div>
                </div>
              </div>
              <div className={"\x73pace-y-1 text-sm text-muted-foreground"}>
                <div>
                  <span className="font-medium">Selected variant:</span>
                </div>
              </div>
            </div>
            <div className={"\x73pace-y-2"}>
              <div className={"flex flex-wrap \x73pace-x-12"}>
                <p><strong>SKU:</strong> <span className="text-sm text-muted-foreground">TEST-FEATURED-01</span></p>
                <p><strong>Unit Price:</strong> <span className="text-sm text-muted-foreground">GH₵29.99</span></p>
              </div>
              <h3 className="mt-8 mb-2 flex items-center gap-x-4 font-medium">Quantity <span className={"flex items-center \x73pace-x-3"}><button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button" disabled> -</button>{" "}<span>1</span>{" "}<button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button"> +</button></span></h3>
              <div className={"mb-8 flex items-center \x6austify-end-safe"}>
                <span className="mr-6 text-sm font-bold text-foreground">Total Payable:</span>
                <p className={"text-2xl font-semibold text-primary \x64ark:\x74ext-brand-100/\x370"}>GH₵29.99</p>
              </div>
            </div>
            <label className={"flex cursor-pointer items-start gap-3 rounded-xl \x62order \x62order-border/\x350 \x62g-secondary/\x330 p-4"}><input className={"mt-0.5 h-5 w-5 \x72ounded \x62order-border \x61ccent-primary"} type="checkbox" />{" "}<span className={"\x73pace-y-1"}><span className="block text-sm font-semibold">Fit prescription lenses</span>{" "}<span className="block text-xs text-muted-foreground">After you place the order, our sales rep will chat with you on WhatsApp to get your prescription. You pay once it has been checked.</span></span></label>
            <div className={"flex flex-col gap-y-4 \x73m:\x66lex-row \x73m:\x73pace-y-0 \x73m:\x73pace-x-2"}>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide lucide-shopping-cart mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg> Add to Cart</button>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1 cursor-pointer"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg> Add to Wishlist</button>
            </div>
            <div className={"\x62order-t pt-4"}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Share this product</p>
                <div className="flex items-center gap-2">
                  <button id="bits-c6" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Facebook</span>
                  </button>
                  <button id="bits-c8" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Twitter</span>
                  </button>
                  <button id="bits-c10" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0" /></svg>{" "}<span className={"\x73r-only"}>Share on Pinterest</span></button>
                  <button id="bits-c12" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" /></svg>{" "}<span className={"\x73r-only"}>Share on WhatsApp</span></button>
                  <button id="bits-c14" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)}>
                    <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" href={"mailto:mailto:?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured"} target="_blank">
                      <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                        <path d="m21.854 2.147-10.94 10.939" />
                      </svg>
                      <span className={"\x73r-only"}>Share via Email</span>
                    </a>
                  </button>
                  <button aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} id="bits-c16" aria-haspopup="menu" data-state="closed" type="button" aria-controls="site-import-popup-1" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 ml-1 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                    </svg>
                    <span className={"\x73r-only"}>More sharing options</span>
                  </button>
                </div>
              </div>
            </div>
            <div className={"\x62order-t \x62order-b py-4"}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Free Returns</p>
                  <p className="text-sm text-muted-foreground">30-day money-back guarantee</p>
                </div>
                <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <div className="w-full" id="bits-c17" data-orientation="horizontal">
            <div className={"h-10 items-center justify-center rounded-md \x62g-muted p-1 text-muted-foreground grid w-full grid-cols-2"} id="bits-c18" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(0); }} id="bits-c19" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-c21" data-site-import-carousel-tab="0-0">Description</button>
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-c20" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-c23" data-site-import-carousel-tab="0-1">FAQs</button>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c21" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-c19">
              <div className="prose max-w-none">
                <p>Test Product Featured is a seeded test product. These lightweight frames are built for all-day wear, with flexible hinges, adjustable nose pads and temple tips that sit comfortably behind the ear. The lenses block blue light from screens and reduce glare from overhead lighting, which helps with eye strain during long working days. Each pair ships with a hard case, a microfibre cleaning cloth and a printed care guide covering cleaning, storage and adjusting the fit at home.</p>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c22" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Product Details</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Brand</span> <span>Aspen</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Material</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Type</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Gender</span> <span>Unisex</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Sizing</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Width</span> <span>135mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Lens Width</span> <span>52mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Bridge Width</span> <span>18mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Temple Length</span> <span>140mm</span></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c23" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal" aria-labelledby="bits-c20">
              <div className="prose max-w-none">
                <p />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Similar Products</h2>
          <div className="relative mx-auto max-w-6xl" role="region" aria-roledescription="carousel" data-site-import-carousel-root="0">{carouselContent0}</div>
        </div>
        <div className="mt-12">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2"><h2 className="text-2xl font-bold">Customer Reviews</h2> <span className="text-gray-500">(1)</span> <span className="flex items-center text-sm text-gray-500">. 4.0 <svg className={"lucide-icon lucide ml-1 h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg></span></div>
            <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" type="button"> Write a Review</button>
          </div>
          <div className={"flex flex-col gap-8 \x6cg:\x66lex-row"}>
            <div className="w-full lg:w-1/3">
              <div className="flex flex-col gap-6 rounded-lg bg-gray-50 p-6">
                <div className={"flex flex-col items-center gap-2 text-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                  <div className="text-3xl font-bold">4.0</div>
                  <div className="flex gap-0.5">
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">1
        review</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-3 text-sm font-medium">Rating Distribution</h4>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">5 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">4 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "100%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">1</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">3 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">2 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">1 star</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div>
                <div className={"mb-6 flex flex-col justify-between \x73m:\x66lex-row"}>
                  <div className="mb-4 sm:mb-0">
                    <h3 className="mb-2 text-lg font-semibold">1
          Review </h3>
                  </div>
                  <div className="w-48">
                    <button className={"flex h-10 w-full items-center justify-between rounded-md \x62order \x62order-input \x62g-background px-3 py-2 text-sm \x72ing-offset-background \x66ocus:\x72ing-2 \x66ocus:\x72ing-ring \x66ocus:\x72ing-offset-2 \x66ocus:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x70laceholder]:\x74ext-muted-foreground [&>\x73pan]:\x6cine-clamp-1"} id="bits-c29" aria-haspopup="listbox" aria-expanded="false" data-state="closed" type="button">Sort by{" "}<svg className="lucide-icon lucide size-4 opacity-50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                    <input style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} name="sort" aria-hidden="true" tabIndex={-1} />
                  </div>
                </div>
                <div className={"\x73pace-y-0"}>
                  <article className={"\x62order-b pb-6"}>
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <div className="mb-1 flex items-center gap-2">
                          <div className="flex gap-0.5">
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                          </div>
                          <span className="font-medium">A very detailed review</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span>Test C.</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Oct 12, 2026</span>
                      </div>
                    </div>
                    <div className="mb-3">
                      <p className="whitespace-pre-wrap">I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, w...</p>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 text-primary \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal"} data-slot="button" type="button"> Read more</button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-4" role="group" aria-label="Helpfulness voting" data-site-import-carousel-root="2"><span className="text-sm text-gray-500">Was this review helpful?</span> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as not helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal text-muted-foreground"} data-slot="button" type="button"> Report</button>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"mt-4 \x62order-t pt-4"}>
          <a className={"text-sm text-primary \x68over:\x75nderline"} href="/reviews">Read all store reviews →</a>
        </div>
      </div>
    </main>
  </main>
  <footer className={"\x62g-primary text-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"} data-website-chrome="">
    <div className={"\x63ontainer mx-auto px-4 py-12"}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className={"\x73pace-y-4"}>
          <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white"} href="/">
            <picture>
              <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
              <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
              <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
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
</div>
<button className={"help-button fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full \x62order \x62g-background px-4 py-2 text-sm font-medium text-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} type="button" aria-label="Help">
  <svg className="lucide-icon lucide size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true">test product featured — Affordables</div>
</Fragment>}
{activeSlide2 === 1 && <Fragment key={1}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
<div className={"flex min-h-screen flex-col bg-white \x64ark:\x62g-stone-950"}>
  <header className={"app-fixed-top fixed top-0 right-0 left-0 z-50 min-h-20 transition-[height] duration-300  \x62g-black/\x330 py-5 text-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-website-chrome="" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer mx-auto flex items-center justify-between px-4"}>
      <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white z-50"} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
      <nav className={"hidden items-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"hidden items-center \x73pace-x-4 \x6dd:\x66lex"}><button className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} type="button" aria-label="Search" title="Search (Ctrl+K)" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg className="lucide-icon lucide lucide-search text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg className="lucide-icon lucide lucide-user text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 relative transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg className="lucide-icon lucide lucide-shopping-cart text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs size-9 group bg-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] rounded-full p-2 text-white \x68over:\x62g-white/\x315 transition-colors"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg className={"lucide-icon lucide h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg className={"lucide-icon lucide absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"z-50 rounded-full p-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 transition-colors"} aria-label="Open menu" aria-expanded="false" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg className="lucide-icon lucide text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  </header>
  <main className="grow" data-app-page-main="">
    <div className="hidden">[object Object]
      [object Object]</div>
    <main className="grow pt-20">
      <div className="bg-gray-50 py-4" data-website-chrome="">
        <div className={"\x63ontainer mx-auto px-4"}>
          <div className="flex items-center text-sm text-gray-600"><a className="hover:text-primary" href="/">Home</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <a className="hover:text-primary" href="/store">Store</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <span className="font-medium text-primary capitalize">test product featured</span></div>
        </div>
      </div>
      <div className={"\x63ontainer mx-auto px-4 py-8"}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className={"\x73pace-y-4"}>
            <div className={"flex aspect-square items-center justify-center overflow-hidden rounded-xl \x62order bg-black"}>
              <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured" />
            </div>
            <div className="scrollbar-visible flex gap-2 overflow-x-auto">
              <div className={"flex aspect-square max-w-40 min-w-40 cursor-pointer items-center justify-center overflow-hidden rounded-lg \x62order \x72ing-2 \x72ing-primary"} role="button" tabIndex={0}>
                <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured - image 1" />
              </div>
            </div>
          </div>
          <div className={"flex flex-col \x73pace-y-6"}>
            <div>
              <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order px-2.5 py-0.5 text-xs font-semibold transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 text-foreground mb-2 ml-2"}>Popular</span>
              <h1 className="pt-4 text-3xl font-bold capitalize">test product featured</h1>
            </div>
            <div className={"\x73pace-y-1"}>
              <p className="text-sm text-muted-foreground">Category: Frames Unisex (Frame)</p>
              <p className="text-sm text-muted-foreground">Brand: Aspen</p>
            </div>
            <div>
              <p className="mb-2">Seeded test product for checking the store pages.</p>
            </div>
            <div className={"\x73pace-y-6"}>
              <div className={"\x73pace-y-4"}>
                <div className={"flex \x69tems-center-safe \x73pace-x-4"}>
                  <div className="text-sm font-medium capitalize">color</div>
                  <div className="flex flex-wrap gap-2">
                    <button className={"rounded-full \x62order px-3 py-1.5 text-sm capitalize transition \x62order-border \x62g-background text-foreground"} type="button" aria-pressed="false" aria-disabled="false" title="black">black</button>
                  </div>
                </div>
              </div>
              <div className={"\x73pace-y-1 text-sm text-muted-foreground"}>
                <div>
                  <span className="font-medium">Selected variant:</span>
                </div>
              </div>
            </div>
            <div className={"\x73pace-y-2"}>
              <div className={"flex flex-wrap \x73pace-x-12"}>
                <p><strong>SKU:</strong> <span className="text-sm text-muted-foreground">TEST-FEATURED-01</span></p>
                <p><strong>Unit Price:</strong> <span className="text-sm text-muted-foreground">GH₵29.99</span></p>
              </div>
              <h3 className="mt-8 mb-2 flex items-center gap-x-4 font-medium">Quantity <span className={"flex items-center \x73pace-x-3"}><button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button" disabled> -</button>{" "}<span>1</span>{" "}<button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button"> +</button></span></h3>
              <div className={"mb-8 flex items-center \x6austify-end-safe"}>
                <span className="mr-6 text-sm font-bold text-foreground">Total Payable:</span>
                <p className={"text-2xl font-semibold text-primary \x64ark:\x74ext-brand-100/\x370"}>GH₵29.99</p>
              </div>
            </div>
            <label className={"flex cursor-pointer items-start gap-3 rounded-xl \x62order \x62order-border/\x350 \x62g-secondary/\x330 p-4"}><input className={"mt-0.5 h-5 w-5 \x72ounded \x62order-border \x61ccent-primary"} type="checkbox" />{" "}<span className={"\x73pace-y-1"}><span className="block text-sm font-semibold">Fit prescription lenses</span>{" "}<span className="block text-xs text-muted-foreground">After you place the order, our sales rep will chat with you on WhatsApp to get your prescription. You pay once it has been checked.</span></span></label>
            <div className={"flex flex-col gap-y-4 \x73m:\x66lex-row \x73m:\x73pace-y-0 \x73m:\x73pace-x-2"}>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide lucide-shopping-cart mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg> Add to Cart</button>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1 cursor-pointer"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg> Add to Wishlist</button>
            </div>
            <div className={"\x62order-t pt-4"}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Share this product</p>
                <div className="flex items-center gap-2">
                  <button id="bits-c6" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Facebook</span>
                  </button>
                  <button id="bits-c8" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Twitter</span>
                  </button>
                  <button id="bits-c10" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0" /></svg>{" "}<span className={"\x73r-only"}>Share on Pinterest</span></button>
                  <button id="bits-c12" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" /></svg>{" "}<span className={"\x73r-only"}>Share on WhatsApp</span></button>
                  <button id="bits-c14" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)}>
                    <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" href={"mailto:mailto:?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured"} target="_blank">
                      <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                        <path d="m21.854 2.147-10.94 10.939" />
                      </svg>
                      <span className={"\x73r-only"}>Share via Email</span>
                    </a>
                  </button>
                  <button aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} id="bits-c16" aria-haspopup="menu" data-state="closed" type="button" aria-controls="site-import-popup-1" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 ml-1 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                    </svg>
                    <span className={"\x73r-only"}>More sharing options</span>
                  </button>
                </div>
              </div>
            </div>
            <div className={"\x62order-t \x62order-b py-4"}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Free Returns</p>
                  <p className="text-sm text-muted-foreground">30-day money-back guarantee</p>
                </div>
                <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <div className="w-full" id="bits-c17" data-orientation="horizontal">
            <div className={"h-10 items-center justify-center rounded-md \x62g-muted p-1 text-muted-foreground grid w-full grid-cols-2"} id="bits-c18" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(0); }} id="bits-c19" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-c21" data-site-import-carousel-tab="0-0">Description</button>
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-c20" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-c23" data-site-import-carousel-tab="0-1">FAQs</button>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c21" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-c19">
              <div className="prose max-w-none">
                <p>Test Product Featured is a seeded test product. These lightweight frames are built for all-day wear, with flexible hinges, adjustable nose pads and temple tips that sit comfortably behind the ear. The lenses block blue light from screens and reduce glare from overhead lighting, which helps with eye strain during long working days. Each pair ships with a hard case, a microfibre cleaning cloth and a printed care guide covering cleaning, storage and adjusting the fit at home.</p>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c22" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Product Details</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Brand</span> <span>Aspen</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Material</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Type</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Gender</span> <span>Unisex</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Sizing</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Width</span> <span>135mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Lens Width</span> <span>52mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Bridge Width</span> <span>18mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Temple Length</span> <span>140mm</span></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c23" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal" aria-labelledby="bits-c20">
              <div className="prose max-w-none">
                <p />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Similar Products</h2>
          <div className="relative mx-auto max-w-6xl" role="region" aria-roledescription="carousel" data-site-import-carousel-root="0">{carouselContent1}</div>
        </div>
        <div className="mt-12">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2"><h2 className="text-2xl font-bold">Customer Reviews</h2> <span className="text-gray-500">(1)</span> <span className="flex items-center text-sm text-gray-500">. 4.0 <svg className={"lucide-icon lucide ml-1 h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg></span></div>
            <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" type="button"> Write a Review</button>
          </div>
          <div className={"flex flex-col gap-8 \x6cg:\x66lex-row"}>
            <div className="w-full lg:w-1/3">
              <div className="flex flex-col gap-6 rounded-lg bg-gray-50 p-6">
                <div className={"flex flex-col items-center gap-2 text-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                  <div className="text-3xl font-bold">4.0</div>
                  <div className="flex gap-0.5">
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">1
        review</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-3 text-sm font-medium">Rating Distribution</h4>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">5 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">4 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "100%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">1</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">3 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">2 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">1 star</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div>
                <div className={"mb-6 flex flex-col justify-between \x73m:\x66lex-row"}>
                  <div className="mb-4 sm:mb-0">
                    <h3 className="mb-2 text-lg font-semibold">1
          Review </h3>
                  </div>
                  <div className="w-48">
                    <button className={"flex h-10 w-full items-center justify-between rounded-md \x62order \x62order-input \x62g-background px-3 py-2 text-sm \x72ing-offset-background \x66ocus:\x72ing-2 \x66ocus:\x72ing-ring \x66ocus:\x72ing-offset-2 \x66ocus:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x70laceholder]:\x74ext-muted-foreground [&>\x73pan]:\x6cine-clamp-1"} id="bits-c29" aria-haspopup="listbox" aria-expanded="false" data-state="closed" type="button">Sort by{" "}<svg className="lucide-icon lucide size-4 opacity-50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                    <input style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} name="sort" aria-hidden="true" tabIndex={-1} />
                  </div>
                </div>
                <div className={"\x73pace-y-0"}>
                  <article className={"\x62order-b pb-6"}>
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <div className="mb-1 flex items-center gap-2">
                          <div className="flex gap-0.5">
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                          </div>
                          <span className="font-medium">A very detailed review</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span>Test C.</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Oct 12, 2026</span>
                      </div>
                    </div>
                    <div className="mb-3">
                      <p className="whitespace-pre-wrap">I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, w...</p>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 text-primary \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal"} data-slot="button" type="button"> Read more</button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-4" role="group" aria-label="Helpfulness voting" data-site-import-carousel-root="2"><span className="text-sm text-gray-500">Was this review helpful?</span> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as not helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal text-muted-foreground"} data-slot="button" type="button"> Report</button>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"mt-4 \x62order-t pt-4"}>
          <a className={"text-sm text-primary \x68over:\x75nderline"} href="/reviews">Read all store reviews →</a>
        </div>
      </div>
    </main>
  </main>
  <footer className={"\x62g-primary text-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"} data-website-chrome="">
    <div className={"\x63ontainer mx-auto px-4 py-12"}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className={"\x73pace-y-4"}>
          <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white"} href="/">
            <picture>
              <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
              <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
              <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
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
</div>
<button className={"help-button fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full \x62order \x62g-background px-4 py-2 text-sm font-medium text-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} type="button" aria-label="Help">
  <svg className="lucide-icon lucide size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true">test product featured — Affordables</div>
</Fragment>}
{activeSlide2 === 2 && <Fragment key={2}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
<div className={"flex min-h-screen flex-col bg-white \x64ark:\x62g-stone-950"}>
  <header className={"app-fixed-top fixed top-0 right-0 left-0 z-50 min-h-20 transition-[height] duration-300  \x62g-black/\x330 py-5 text-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-website-chrome="" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer mx-auto flex items-center justify-between px-4"}>
      <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white z-50"} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
      <nav className={"hidden items-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"hidden items-center \x73pace-x-4 \x6dd:\x66lex"}><button className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} type="button" aria-label="Search" title="Search (Ctrl+K)" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg className="lucide-icon lucide lucide-search text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg className="lucide-icon lucide lucide-user text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 relative transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg className="lucide-icon lucide lucide-shopping-cart text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs size-9 group bg-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] rounded-full p-2 text-white \x68over:\x62g-white/\x315 transition-colors"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg className={"lucide-icon lucide h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg className={"lucide-icon lucide absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"z-50 rounded-full p-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 transition-colors"} aria-label="Open menu" aria-expanded="false" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg className="lucide-icon lucide text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  </header>
  <main className="grow" data-app-page-main="">
    <div className="hidden">[object Object]
      [object Object]</div>
    <main className="grow pt-20">
      <div className="bg-gray-50 py-4" data-website-chrome="">
        <div className={"\x63ontainer mx-auto px-4"}>
          <div className="flex items-center text-sm text-gray-600"><a className="hover:text-primary" href="/">Home</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <a className="hover:text-primary" href="/store">Store</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <span className="font-medium text-primary capitalize">test product featured</span></div>
        </div>
      </div>
      <div className={"\x63ontainer mx-auto px-4 py-8"}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className={"\x73pace-y-4"}>
            <div className={"flex aspect-square items-center justify-center overflow-hidden rounded-xl \x62order bg-black"}>
              <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured" />
            </div>
            <div className="scrollbar-visible flex gap-2 overflow-x-auto">
              <div className={"flex aspect-square max-w-40 min-w-40 cursor-pointer items-center justify-center overflow-hidden rounded-lg \x62order \x72ing-2 \x72ing-primary"} role="button" tabIndex={0}>
                <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured - image 1" />
              </div>
            </div>
          </div>
          <div className={"flex flex-col \x73pace-y-6"}>
            <div>
              <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order px-2.5 py-0.5 text-xs font-semibold transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 text-foreground mb-2 ml-2"}>Popular</span>
              <h1 className="pt-4 text-3xl font-bold capitalize">test product featured</h1>
            </div>
            <div className={"\x73pace-y-1"}>
              <p className="text-sm text-muted-foreground">Category: Frames Unisex (Frame)</p>
              <p className="text-sm text-muted-foreground">Brand: Aspen</p>
            </div>
            <div>
              <p className="mb-2">Seeded test product for checking the store pages.</p>
            </div>
            <div className={"\x73pace-y-6"}>
              <div className={"\x73pace-y-4"}>
                <div className={"flex \x69tems-center-safe \x73pace-x-4"}>
                  <div className="text-sm font-medium capitalize">color</div>
                  <div className="flex flex-wrap gap-2">
                    <button className={"rounded-full \x62order px-3 py-1.5 text-sm capitalize transition \x62order-border \x62g-background text-foreground"} type="button" aria-pressed="false" aria-disabled="false" title="black">black</button>
                  </div>
                </div>
              </div>
              <div className={"\x73pace-y-1 text-sm text-muted-foreground"}>
                <div>
                  <span className="font-medium">Selected variant:</span>
                </div>
              </div>
            </div>
            <div className={"\x73pace-y-2"}>
              <div className={"flex flex-wrap \x73pace-x-12"}>
                <p><strong>SKU:</strong> <span className="text-sm text-muted-foreground">TEST-FEATURED-01</span></p>
                <p><strong>Unit Price:</strong> <span className="text-sm text-muted-foreground">GH₵29.99</span></p>
              </div>
              <h3 className="mt-8 mb-2 flex items-center gap-x-4 font-medium">Quantity <span className={"flex items-center \x73pace-x-3"}><button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button" disabled> -</button>{" "}<span>1</span>{" "}<button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button"> +</button></span></h3>
              <div className={"mb-8 flex items-center \x6austify-end-safe"}>
                <span className="mr-6 text-sm font-bold text-foreground">Total Payable:</span>
                <p className={"text-2xl font-semibold text-primary \x64ark:\x74ext-brand-100/\x370"}>GH₵29.99</p>
              </div>
            </div>
            <label className={"flex cursor-pointer items-start gap-3 rounded-xl \x62order \x62order-border/\x350 \x62g-secondary/\x330 p-4"}><input className={"mt-0.5 h-5 w-5 \x72ounded \x62order-border \x61ccent-primary"} type="checkbox" />{" "}<span className={"\x73pace-y-1"}><span className="block text-sm font-semibold">Fit prescription lenses</span>{" "}<span className="block text-xs text-muted-foreground">After you place the order, our sales rep will chat with you on WhatsApp to get your prescription. You pay once it has been checked.</span></span></label>
            <div className={"flex flex-col gap-y-4 \x73m:\x66lex-row \x73m:\x73pace-y-0 \x73m:\x73pace-x-2"}>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide lucide-shopping-cart mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg> Add to Cart</button>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1 cursor-pointer"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg> Add to Wishlist</button>
            </div>
            <div className={"\x62order-t pt-4"}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Share this product</p>
                <div className="flex items-center gap-2">
                  <button id="bits-c6" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Facebook</span>
                  </button>
                  <button id="bits-c8" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Twitter</span>
                  </button>
                  <button id="bits-c10" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0" /></svg>{" "}<span className={"\x73r-only"}>Share on Pinterest</span></button>
                  <button id="bits-c12" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" /></svg>{" "}<span className={"\x73r-only"}>Share on WhatsApp</span></button>
                  <button id="bits-c14" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)}>
                    <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" href={"mailto:mailto:?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured"} target="_blank">
                      <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                        <path d="m21.854 2.147-10.94 10.939" />
                      </svg>
                      <span className={"\x73r-only"}>Share via Email</span>
                    </a>
                  </button>
                  <button aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} id="bits-c16" aria-haspopup="menu" data-state="closed" type="button" aria-controls="site-import-popup-1" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 ml-1 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                    </svg>
                    <span className={"\x73r-only"}>More sharing options</span>
                  </button>
                </div>
              </div>
            </div>
            <div className={"\x62order-t \x62order-b py-4"}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Free Returns</p>
                  <p className="text-sm text-muted-foreground">30-day money-back guarantee</p>
                </div>
                <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <div className="w-full" id="bits-c17" data-orientation="horizontal">
            <div className={"h-10 items-center justify-center rounded-md \x62g-muted p-1 text-muted-foreground grid w-full grid-cols-2"} id="bits-c18" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(0); }} id="bits-c19" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-c21" data-site-import-carousel-tab="0-0">Description</button>
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-c20" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-c23" data-site-import-carousel-tab="0-1">FAQs</button>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c21" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-c19">
              <div className="prose max-w-none">
                <p>Test Product Featured is a seeded test product. These lightweight frames are built for all-day wear, with flexible hinges, adjustable nose pads and temple tips that sit comfortably behind the ear. The lenses block blue light from screens and reduce glare from overhead lighting, which helps with eye strain during long working days. Each pair ships with a hard case, a microfibre cleaning cloth and a printed care guide covering cleaning, storage and adjusting the fit at home.</p>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c22" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Product Details</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Brand</span> <span>Aspen</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Material</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Type</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Gender</span> <span>Unisex</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Sizing</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Width</span> <span>135mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Lens Width</span> <span>52mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Bridge Width</span> <span>18mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Temple Length</span> <span>140mm</span></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c23" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal" aria-labelledby="bits-c20">
              <div className="prose max-w-none">
                <p />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Similar Products</h2>
          <div className="relative mx-auto max-w-6xl" role="region" aria-roledescription="carousel" data-site-import-carousel-root="0">{carouselContent2}</div>
        </div>
        <div className="mt-12">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2"><h2 className="text-2xl font-bold">Customer Reviews</h2> <span className="text-gray-500">(1)</span> <span className="flex items-center text-sm text-gray-500">. 4.0 <svg className={"lucide-icon lucide ml-1 h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg></span></div>
            <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" type="button"> Write a Review</button>
          </div>
          <div className={"flex flex-col gap-8 \x6cg:\x66lex-row"}>
            <div className="w-full lg:w-1/3">
              <div className="flex flex-col gap-6 rounded-lg bg-gray-50 p-6">
                <div className={"flex flex-col items-center gap-2 text-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                  <div className="text-3xl font-bold">4.0</div>
                  <div className="flex gap-0.5">
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">1
        review</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-3 text-sm font-medium">Rating Distribution</h4>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">5 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">4 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "100%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">1</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">3 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">2 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">1 star</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div>
                <div className={"mb-6 flex flex-col justify-between \x73m:\x66lex-row"}>
                  <div className="mb-4 sm:mb-0">
                    <h3 className="mb-2 text-lg font-semibold">1
          Review </h3>
                  </div>
                  <div className="w-48">
                    <button className={"flex h-10 w-full items-center justify-between rounded-md \x62order \x62order-input \x62g-background px-3 py-2 text-sm \x72ing-offset-background \x66ocus:\x72ing-2 \x66ocus:\x72ing-ring \x66ocus:\x72ing-offset-2 \x66ocus:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x70laceholder]:\x74ext-muted-foreground [&>\x73pan]:\x6cine-clamp-1"} id="bits-c29" aria-haspopup="listbox" aria-expanded="false" data-state="closed" type="button">Sort by{" "}<svg className="lucide-icon lucide size-4 opacity-50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                    <input style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} name="sort" aria-hidden="true" tabIndex={-1} />
                  </div>
                </div>
                <div className={"\x73pace-y-0"}>
                  <article className={"\x62order-b pb-6"}>
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <div className="mb-1 flex items-center gap-2">
                          <div className="flex gap-0.5">
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                          </div>
                          <span className="font-medium">A very detailed review</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span>Test C.</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Oct 12, 2026</span>
                      </div>
                    </div>
                    <div className="mb-3">
                      <p className="whitespace-pre-wrap">I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, w...</p>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 text-primary \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal"} data-slot="button" type="button"> Read more</button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-4" role="group" aria-label="Helpfulness voting" data-site-import-carousel-root="2"><span className="text-sm text-gray-500">Was this review helpful?</span> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as not helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal text-muted-foreground"} data-slot="button" type="button"> Report</button>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"mt-4 \x62order-t pt-4"}>
          <a className={"text-sm text-primary \x68over:\x75nderline"} href="/reviews">Read all store reviews →</a>
        </div>
      </div>
    </main>
  </main>
  <footer className={"\x62g-primary text-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"} data-website-chrome="">
    <div className={"\x63ontainer mx-auto px-4 py-12"}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className={"\x73pace-y-4"}>
          <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white"} href="/">
            <picture>
              <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
              <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
              <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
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
</div>
<button className={"help-button fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full \x62order \x62g-background px-4 py-2 text-sm font-medium text-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} type="button" aria-label="Help">
  <svg className="lucide-icon lucide size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true">test product featured — Affordables</div>
</Fragment>}
{activeSlide2 === 3 && <Fragment key={3}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
<div className={"flex min-h-screen flex-col bg-white \x64ark:\x62g-stone-950"}>
  <header className={"app-fixed-top fixed top-0 right-0 left-0 z-50 min-h-20 transition-[height] duration-300  \x62g-black/\x330 py-5 text-white \x62ackdrop-blur-xs"} style={{ height: "80px" }} data-website-chrome="" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"bg-white/90\",\"py-3\",\"text-primary\",\"shadow-xs\",\"backdrop-blur-md\",\"dark:bg-neutral-900/80\"],\"removed\":[\"bg-black/30\",\"py-5\",\"text-white\",\"backdrop-blur-xs\"],\"threshold\":633}}"}>
    <div className={"\x63ontainer mx-auto flex items-center justify-between px-4"}>
      <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white z-50"} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
      <nav className={"hidden items-center \x73pace-x-8 \x6dd:\x66lex"}><a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/">Home</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/store">Shop</a>  <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/resources">Resources</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/frequently-asked-questions">FAQ</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/about-us">About</a> <a className={"nav-link \x61fter:\x62g-primary-foreground \x64ark:\x61fter:\x62g-primary \x68over:\x74ext-opacity-80 transition-colors"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"after:bg-primary\"],\"removed\":[\"after:bg-primary-foreground\",\"dark:after:bg-primary\"],\"threshold\":633}}"} href="/contact-us">Contact</a></nav>
      <div className={"hidden items-center \x73pace-x-4 \x6dd:\x66lex"}><button className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} type="button" aria-label="Search" title="Search (Ctrl+K)" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}><svg className="lucide-icon lucide lucide-search text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></button> <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/auth" title="Sign in"><svg className="lucide-icon lucide lucide-user text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>{" "}<span className={"\x73r-only"}>Sign in</span></a>  <a className={"rounded-full p-2 \x68over:\x62g-white/\x315 relative transition-colors \x64ark:\x68over:\x62g-white/\x315"} data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-black/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"} href="/cart"><svg className="lucide-icon lucide lucide-shopping-cart text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\"],\"removed\":[\"text-white\"],\"threshold\":633}}"}><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>{" "}</a> <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x73hadow-xs size-9 group bg-transparent \x64ark:\x62g-transparent \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] rounded-full p-2 text-white \x68over:\x62g-white/\x315 transition-colors"} data-slot="button" type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"text-primary\",\"hover:bg-black/10\"],\"removed\":[\"text-white\",\"hover:bg-white/15\"],\"threshold\":633}}"}>{" "}<svg className={"lucide-icon lucide h-[1.2rem] w-[1.2rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 transition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>{" "}<svg className={"lucide-icon lucide absolute h-[1.2rem] w-[1.2rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white transition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg></button> </div>
      <button className={"z-50 rounded-full p-2 \x6dd:\x68idden \x68over:\x62g-white/\x315 transition-colors"} aria-label="Open menu" aria-expanded="false" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"hover:bg-gray-800/15\"],\"removed\":[\"hover:bg-white/15\"],\"threshold\":633}}"}>
        <svg className="lucide-icon lucide text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </div>
  </header>
  <main className="grow" data-app-page-main="">
    <div className="hidden">[object Object]
      [object Object]</div>
    <main className="grow pt-20">
      <div className="bg-gray-50 py-4" data-website-chrome="">
        <div className={"\x63ontainer mx-auto px-4"}>
          <div className="flex items-center text-sm text-gray-600"><a className="hover:text-primary" href="/">Home</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <a className="hover:text-primary" href="/store">Store</a> <svg className="lucide-icon lucide mx-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg> <span className="font-medium text-primary capitalize">test product featured</span></div>
        </div>
      </div>
      <div className={"\x63ontainer mx-auto px-4 py-8"}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className={"\x73pace-y-4"}>
            <div className={"flex aspect-square items-center justify-center overflow-hidden rounded-xl \x62order bg-black"}>
              <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured" />
            </div>
            <div className="scrollbar-visible flex gap-2 overflow-x-auto">
              <div className={"flex aspect-square max-w-40 min-w-40 cursor-pointer items-center justify-center overflow-hidden rounded-lg \x62order \x72ing-2 \x72ing-primary"} role="button" tabIndex={0}>
                <img className={"h-full w-full object-cover [&]:max-w-none"} src="/site-assets/1eb6aaf4b156cdd2.png" alt="test product featured - image 1" />
              </div>
            </div>
          </div>
          <div className={"flex flex-col \x73pace-y-6"}>
            <div>
              <span className={"\x66ocus:\x72ing-ring inline-flex items-center rounded-full \x62order px-2.5 py-0.5 text-xs font-semibold transition-colors \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 text-foreground mb-2 ml-2"}>Popular</span>
              <h1 className="pt-4 text-3xl font-bold capitalize">test product featured</h1>
            </div>
            <div className={"\x73pace-y-1"}>
              <p className="text-sm text-muted-foreground">Category: Frames Unisex (Frame)</p>
              <p className="text-sm text-muted-foreground">Brand: Aspen</p>
            </div>
            <div>
              <p className="mb-2">Seeded test product for checking the store pages.</p>
            </div>
            <div className={"\x73pace-y-6"}>
              <div className={"\x73pace-y-4"}>
                <div className={"flex \x69tems-center-safe \x73pace-x-4"}>
                  <div className="text-sm font-medium capitalize">color</div>
                  <div className="flex flex-wrap gap-2">
                    <button className={"rounded-full \x62order px-3 py-1.5 text-sm capitalize transition \x62order-border \x62g-background text-foreground"} type="button" aria-pressed="false" aria-disabled="false" title="black">black</button>
                  </div>
                </div>
              </div>
              <div className={"\x73pace-y-1 text-sm text-muted-foreground"}>
                <div>
                  <span className="font-medium">Selected variant:</span>
                </div>
              </div>
            </div>
            <div className={"\x73pace-y-2"}>
              <div className={"flex flex-wrap \x73pace-x-12"}>
                <p><strong>SKU:</strong> <span className="text-sm text-muted-foreground">TEST-FEATURED-01</span></p>
                <p><strong>Unit Price:</strong> <span className="text-sm text-muted-foreground">GH₵29.99</span></p>
              </div>
              <h3 className="mt-8 mb-2 flex items-center gap-x-4 font-medium">Quantity <span className={"flex items-center \x73pace-x-3"}><button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button" disabled> -</button>{" "}<span>1</span>{" "}<button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9"} data-slot="button" type="button"> +</button></span></h3>
              <div className={"mb-8 flex items-center \x6austify-end-safe"}>
                <span className="mr-6 text-sm font-bold text-foreground">Total Payable:</span>
                <p className={"text-2xl font-semibold text-primary \x64ark:\x74ext-brand-100/\x370"}>GH₵29.99</p>
              </div>
            </div>
            <label className={"flex cursor-pointer items-start gap-3 rounded-xl \x62order \x62order-border/\x350 \x62g-secondary/\x330 p-4"}><input className={"mt-0.5 h-5 w-5 \x72ounded \x62order-border \x61ccent-primary"} type="checkbox" />{" "}<span className={"\x73pace-y-1"}><span className="block text-sm font-semibold">Fit prescription lenses</span>{" "}<span className="block text-xs text-muted-foreground">After you place the order, our sales rep will chat with you on WhatsApp to get your prescription. You pay once it has been checked.</span></span></label>
            <div className={"flex flex-col gap-y-4 \x73m:\x66lex-row \x73m:\x73pace-y-0 \x73m:\x73pace-x-2"}>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide lucide-shopping-cart mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg> Add to Cart</button>
              <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3 flex-1 cursor-pointer"} data-slot="button" type="button">{" "}<svg className="lucide-icon lucide mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg> Add to Wishlist</button>
            </div>
            <div className={"\x62order-t pt-4"}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Share this product</p>
                <div className="flex items-center gap-2">
                  <button id="bits-c6" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Facebook</span>
                  </button>
                  <button id="bits-c8" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                    <span className={"\x73r-only"}>Share on Twitter</span>
                  </button>
                  <button id="bits-c10" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0" /></svg>{" "}<span className={"\x73r-only"}>Share on Pinterest</span></button>
                  <button id="bits-c12" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" /></svg>{" "}<span className={"\x73r-only"}>Share on WhatsApp</span></button>
                  <button id="bits-c14" data-state="closed" tabIndex={0} type="button" {...({ aschild: "true" } as any)}>
                    <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" href={"mailto:mailto:?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured?subject=Check%20out%20test%20product%20featured%20from%20Affordables%20GH&body=Seeded%20test%20product%20for%20checking%20the%20store%20pages.%0A%0Ahttps%3A%2F%2Fv0.affordablesgh.com%2Fproducts%2Ftest-product-featured"} target="_blank">
                      <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                        <path d="m21.854 2.147-10.94 10.939" />
                      </svg>
                      <span className={"\x73r-only"}>Share via Email</span>
                    </a>
                  </button>
                  <button aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} id="bits-c16" aria-haspopup="menu" data-state="closed" type="button" aria-controls="site-import-popup-1" {...({ aschild: "true" } as any)} />
                  <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 ml-1 rounded-full"} data-slot="button" type="button">
                    <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                    </svg>
                    <span className={"\x73r-only"}>More sharing options</span>
                  </button>
                </div>
              </div>
            </div>
            <div className={"\x62order-t \x62order-b py-4"}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Free Returns</p>
                  <p className="text-sm text-muted-foreground">30-day money-back guarantee</p>
                </div>
                <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <div className="w-full" id="bits-c17" data-orientation="horizontal">
            <div className={"h-10 items-center justify-center rounded-md \x62g-muted p-1 text-muted-foreground grid w-full grid-cols-2"} id="bits-c18" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide2(0); }} id="bits-c19" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-c21" data-site-import-carousel-tab="0-0">Description</button>
              <button className={"inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap \x72ing-offset-background transition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64ata-[\x73tate=\x61ctive]:\x62g-background \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs"} id="bits-c20" role="tab" data-state="inactive" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-c23" data-site-import-carousel-tab="0-1">FAQs</button>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c21" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-c19">
              <div className="prose max-w-none">
                <p>Test Product Featured is a seeded test product. These lightweight frames are built for all-day wear, with flexible hinges, adjustable nose pads and temple tips that sit comfortably behind the ear. The lenses block blue light from screens and reduce glare from overhead lighting, which helps with eye strain during long working days. Each pair ships with a hard case, a microfibre cleaning cloth and a printed care guide covering cleaning, storage and adjusting the fit at home.</p>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c22" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Product Details</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Brand</span> <span>Aspen</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Material</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Type</span> <span /></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Gender</span> <span>Unisex</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Sizing</h3>
                  <ul className={"\x73pace-y-2"}>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Frame Width</span> <span>135mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Lens Width</span> <span>52mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Bridge Width</span> <span>18mm</span></li>
                    <li className={"flex justify-between \x62order-b pb-2"}><span className="text-muted-foreground">Temple Length</span> <span>140mm</span></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className={"mt-2 \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden py-6"} id="bits-c23" role="tabpanel" hidden tabIndex={0} data-state="inactive" data-orientation="horizontal" aria-labelledby="bits-c20">
              <div className="prose max-w-none">
                <p />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Similar Products</h2>
          <div className="relative mx-auto max-w-6xl" role="region" aria-roledescription="carousel" data-site-import-carousel-root="0">{carouselContent3}</div>
        </div>
        <div className="mt-12">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2"><h2 className="text-2xl font-bold">Customer Reviews</h2> <span className="text-gray-500">(1)</span> <span className="flex items-center text-sm text-gray-500">. 4.0 <svg className={"lucide-icon lucide ml-1 h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg></span></div>
            <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary text-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 h-9 px-4 py-2 \x68as-[>\x73vg]:\x70x-3"} data-slot="button" type="button"> Write a Review</button>
          </div>
          <div className={"flex flex-col gap-8 \x6cg:\x66lex-row"}>
            <div className="w-full lg:w-1/3">
              <div className="flex flex-col gap-6 rounded-lg bg-gray-50 p-6">
                <div className={"flex flex-col items-center gap-2 text-center \x73m:\x69tems-start \x73m:\x74ext-left"}>
                  <div className="text-3xl font-bold">4.0</div>
                  <div className="flex gap-0.5">
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                      <svg className={"lucide-icon lucide h-5 w-5 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">1
        review</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-3 text-sm font-medium">Rating Distribution</h4>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">5 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">4 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "100%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">1</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">3 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">2 stars</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                  <button className="mb-2 flex w-full items-center text-left hover:opacity-80" type="button">
                    <span className="w-8 text-sm text-gray-500">1 star</span>
                    <div className="mx-3 h-2 flex-1 rounded-full bg-gray-200">
                      <div className={"h-2 rounded-full \x62g-[\x76ar(\x2d-primary)] transition-all"} style={{ width: "0%" }} />
                    </div>
                    <span className="w-8 text-right text-sm text-gray-500">0</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div>
                <div className={"mb-6 flex flex-col justify-between \x73m:\x66lex-row"}>
                  <div className="mb-4 sm:mb-0">
                    <h3 className="mb-2 text-lg font-semibold">1
          Review </h3>
                  </div>
                  <div className="w-48">
                    <button className={"flex h-10 w-full items-center justify-between rounded-md \x62order \x62order-input \x62g-background px-3 py-2 text-sm \x72ing-offset-background \x66ocus:\x72ing-2 \x66ocus:\x72ing-ring \x66ocus:\x72ing-offset-2 \x66ocus:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 \x64ata-[\x70laceholder]:\x74ext-muted-foreground [&>\x73pan]:\x6cine-clamp-1"} id="bits-c29" aria-haspopup="listbox" aria-expanded="false" data-state="closed" type="button">Sort by{" "}<svg className="lucide-icon lucide size-4 opacity-50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
                    <input style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} name="sort" aria-hidden="true" tabIndex={-1} />
                  </div>
                </div>
                <div className={"\x73pace-y-0"}>
                  <article className={"\x62order-b pb-6"}>
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <div className="mb-1 flex items-center gap-2">
                          <div className="flex gap-0.5">
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-[\x76ar(\x2d-primary)] \x74ext-[\x76ar(\x2d-primary)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                            <button className={"\x72ounded \x66ocus:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-primary"} type="button" disabled>
                              <svg className={"lucide-icon lucide h-4 w-4 \x66ill-transparent text-gray-300"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                            </button>
                          </div>
                          <span className="font-medium">A very detailed review</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span>Test C.</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Oct 12, 2026</span>
                      </div>
                    </div>
                    <div className="mb-3">
                      <p className="whitespace-pre-wrap">I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, w...</p>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 text-primary \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal"} data-slot="button" type="button"> Read more</button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-4" role="group" aria-label="Helpfulness voting" data-site-import-carousel-root="2"><span className="text-sm text-gray-500">Was this review helpful?</span> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button> <button className={"inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold transition-transform duration-200 \x68over:\x73cale-110 md:min-h-0 md:min-w-0 text-gray-500 \x68over:\x74ext-[\x76ar(\x2d-primary)]"} type="button" aria-label="Mark as not helpful" aria-pressed="false"><svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>{" "}<span aria-live="polite">0</span></button></div>
                      <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x75nderline-offset-4 \x68over:\x75nderline gap-1.5 rounded-md \x68as-[>\x73vg]:\x70x-2.\x35 h-auto px-0 py-0 font-normal text-muted-foreground"} data-slot="button" type="button"> Report</button>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"mt-4 \x62order-t pt-4"}>
          <a className={"text-sm text-primary \x68over:\x75nderline"} href="/reviews">Read all store reviews →</a>
        </div>
      </div>
    </main>
  </main>
  <footer className={"\x62g-primary text-white \x64ark:\x62g-stone-950 \x64ark:\x74ext-gray-400"} data-website-chrome="">
    <div className={"\x63ontainer mx-auto px-4 py-12"}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className={"\x73pace-y-4"}>
          <a className={"flex-none text-xl font-semibold focus:opacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white"} href="/">
            <picture>
              <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
              <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
              <img className={"h-10 w-auto [&]:max-w-none"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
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
</div>
<button className={"help-button fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full \x62order \x62g-background px-4 py-2 text-sm font-medium text-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }} type="button" aria-label="Help">
  <svg className="lucide-icon lucide size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true">test product featured — Affordables</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <div style={{ display: "contents" }} data-site-import-carousel-root="1">{carouselContent4}</div>
      <div className={"z-50 min-w-32 overflow-hidden rounded-md \x62order \x62g-popover p-1 text-popover-foreground \x73hadow-md \x6futline-hidden \x64ata-[\x73ide=\x62ottom]:\x73lide-in-from-top-2 \x64ata-[\x73ide=\x6ceft]:\x73lide-in-from-right-2 \x64ata-[\x73ide=\x72ight]:\x73lide-in-from-left-2 \x64ata-[\x73ide=\x74op]:\x73lide-in-from-bottom-2 \x64ata-[\x73tate=\x63losed]:\x61nimate-out \x64ata-[\x73tate=\x63losed]:\x66ade-out-0 \x64ata-[\x73tate=\x63losed]:\x7aoom-out-95 \x64ata-[\x73tate=\x6fpen]:\x61nimate-in \x64ata-[\x73tate=\x6fpen]:\x66ade-in-0 \x64ata-[\x73tate=\x6fpen]:\x7aoom-in-95"} data-import-mobile-style={"0"} data-state={openMenu0 === "observed-1" ? "open" : ("open")} hidden={openMenu0 === "observed-1" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-1" ? { pointerEvents: "auto", "--bits-dropdown-menu-content-transform-origin": "var(--bits-floating-transform-origin)", "--bits-dropdown-menu-content-available-width": "var(--bits-floating-available-width)", "--bits-dropdown-menu-content-available-height": "var(--bits-floating-available-height)", "--bits-dropdown-menu-anchor-width": "var(--bits-floating-anchor-width)", "--bits-dropdown-menu-anchor-height": "var(--bits-floating-anchor-height)", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties : ({ pointerEvents: "auto", "--bits-dropdown-menu-content-transform-origin": "var(--bits-floating-transform-origin)", "--bits-dropdown-menu-content-available-width": "var(--bits-floating-available-width)", "--bits-dropdown-menu-content-available-height": "var(--bits-floating-available-height)", "--bits-dropdown-menu-anchor-width": "var(--bits-floating-anchor-width)", "--bits-dropdown-menu-anchor-height": "var(--bits-floating-anchor-height)", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1", display: "none" } as CSSProperties)} role="menu" aria-orientation="vertical" data-side="top" tabIndex={-1} data-site-import-observed-popup="" id="site-import-popup-1" data-site-import-responsive="554" {...({ forcemount: "false" } as any)}>
        <div className={"relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm \x6futline-hidden transition-colors select-none \x64ata-disabled:\x70ointer-events-none \x64ata-disabled:\x6fpacity-50 \x64ata-highlighted:\x74ext-inherit \x64ata-[\x68ighlighted]:\x62g-accent/\x310 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0"} id="bits-c33" tabIndex={-1} role="menuitem" aria-disabled="false">Copy link</div>
        <div className={"relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm \x6futline-hidden transition-colors select-none \x64ata-disabled:\x70ointer-events-none \x64ata-disabled:\x6fpacity-50 \x64ata-highlighted:\x74ext-inherit \x64ata-[\x68ighlighted]:\x62g-accent/\x310 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0"} id="bits-c34" tabIndex={-1} role="menuitem" aria-disabled="false">
          <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} style={{ boxShadow: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.55 -0.0103528 -0.038637 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px", outlineWidth: "1px" } as CSSProperties} data-slot="button" type="button">
            <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
            </svg>
            <span className={"\x73r-only"}>Share on Telegram</span>
          </button>
        </div>
        <div className={"relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm \x6futline-hidden transition-colors select-none \x64ata-disabled:\x70ointer-events-none \x64ata-disabled:\x6fpacity-50 \x64ata-highlighted:\x74ext-inherit \x64ata-[\x68ighlighted]:\x62g-accent/\x310 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0"} id="bits-c35" tabIndex={-1} role="menuitem" aria-disabled="false">
          <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">
            <svg className="lucide-icon lucide h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span className={"\x73r-only"}>Share on LinkedIn</span>
          </button>
        </div>
        <div className={"relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm \x6futline-hidden transition-colors select-none \x64ata-disabled:\x70ointer-events-none \x64ata-disabled:\x6fpacity-50 \x64ata-highlighted:\x74ext-inherit \x64ata-[\x68ighlighted]:\x62g-accent/\x310 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0"} id="bits-c36" tabIndex={-1} role="menuitem" aria-disabled="false">
          <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a7.6 7.6 0 0 0-7.6 7.6c0 2 .8 3.8 2.1 5.2L0 16l3.6-1.2a7.6 7.6 0 0 0 4.4 1.4 7.6 7.6 0 0 0 7.6-7.6A7.6 7.6 0 0 0 8 0zm-.4 3.6c.4 0 .8.1 1.1.2.3.1.6.3.8.5.2.2.4.5.5.8.1.3.1.7 0 1-.1.3-.3.6-.5.8-.2.2-.5.4-.8.5-.3.1-.7.1-1 0-.3-.1-.6-.3-.8-.5-.2-.2-.4-.5-.5-.8-.1-.3-.1-.7 0-1 .1-.3.3-.6.5-.8.2-.2.5-.4.8-.5.3-.1.7-.1 1 0zm3.6 0c.4 0 .8.1 1.1.2.3.1.6.3.8.5.2.2.4.5.5.8.1.3.1.7 0 1-.1.3-.3.6-.5.8-.2.2-.5.4-.8.5-.3.1-.7.1-1 0-.3-.1-.6-.3-.8-.5-.2-.2-.4-.5-.5-.8-.1-.3-.1-.7 0-1 .1-.3.3-.6.5-.8.2-.2.5-.4.8-.5.3-.1.7-.1 1 0z" /></svg>{" "}<span className={"\x73r-only"}>Share on Wechat</span></button>
        </div>
        <div className={"relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm \x6futline-hidden transition-colors select-none \x64ata-disabled:\x70ointer-events-none \x64ata-disabled:\x6fpacity-50 \x64ata-highlighted:\x74ext-inherit \x64ata-[\x68ighlighted]:\x62g-accent/\x310 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0"} id="bits-c37" tabIndex={-1} role="menuitem" aria-disabled="false">
          <button className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-sm font-medium \x6futline-none transition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent hover:text-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order size-9 rounded-full"} data-slot="button" type="button">{" "}<svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.6 0 0 3.4 0 7.6c0 2.5 1.2 4.7 3.1 6.1V16l2.9-1.6c.8.2 1.6.3 2.4.3 4.4 0 8-3.4 8-7.6C16 3.4 12.4 0 8 0zm3.8 5.3l-3.1 3.3-3.1-3.3-3.9 4.1 3.1 3.3 3.1-3.3 3.9-4.1z" /></svg>{" "}<span className={"\x73r-only"}>Share on Messenger</span></button>
        </div>
      </div>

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
