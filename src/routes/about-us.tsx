import type { CSSProperties } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle, ScanFace } from "lucide-react";
import frameTortoise from "@/assets/brand/frame-tortoise.webp.asset.json";
import framesBrowline from "@/assets/brand/frames-browline.webp.asset.json";
import framesStack from "@/assets/brand/frames-stack.webp.asset.json";
import framesTrio from "@/assets/brand/frames-trio.webp.asset.json";
import handover from "@/assets/brand/handover.webp.asset.json";
import lensFitting from "@/assets/brand/lens-fitting.webp.asset.json";
import portraitAdjust from "@/assets/brand/portrait-adjust.webp.asset.json";
import portraitQuavo from "@/assets/brand/portrait-quavo.webp.asset.json";
import shoppingBag from "@/assets/brand/shopping-bag.webp.asset.json";
import sunniesCase from "@/assets/brand/sunnies-case.webp.asset.json";
import unboxing from "@/assets/brand/unboxing.webp.asset.json";
import { Accent, Kicker, Pin, SectionIntro, SocialCards, displayTitle, sectionHeading } from "@/components/site/editorial";
import { Reveal } from "@/components/site/motion";
import { DARK_DOCUMENT, Page, container, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { ProductCard } from "@/components/site/product-card";
import { getProduct, startingPrice } from "@/lib/catalog";
import { WHATSAPP } from "@/lib/site-content";

export const Route = createFileRoute("/about-us")({
  head: () => pageHead("About Us — Affordables", "Affordables is an eyewear, prescription lens and fashion accessories shop in Madina, Accra. Clean, classy, confident."),
  staticData: DARK_DOCUMENT,
  component: AboutUs,
});

const instagram = (path: string) => `https://www.instagram.com/affordables__/${path}/`;

const FACTS = [
  { icon: MapPin, label: "Find us", value: "Madina, Accra" },
  { icon: Clock, label: "Open", value: "Mon–Sat, 9AM–6PM" },
  { icon: MessageCircle, label: "WhatsApp", value: WHATSAPP.number },
];

const PICKS = ["quavo-frames-824191", "gavyn-sunnies-602600", "test-product-featured"].map((slug) => {
  const product = getProduct(slug);
  return { key: product.slug, product, ...startingPrice(product) };
});

/* The shop's own "How to order" steps, from its Instagram page. */
const MOVES = [
  { title: "Send a message, or shop here", text: `Message us on WhatsApp on ${WHATSAPP.number}, or add what you like to your cart on this site.`, image: framesStack.url, alt: "A row of frames on display" },
  { title: "We confirm it is available", text: "We check the frame, the colour and your lens choice, and answer any question before you pay.", image: framesTrio.url, alt: "Three frames in different colours" },
  { title: "Pay, and we fit your lenses", text: "Prescription lenses are cut and fitted to your frame by hand in our shop.", image: lensFitting.url, alt: "A lens being fitted by hand" },
  { title: "Delivered, or ready to collect", text: "Give us your delivery details and follow every step on the order tracking page.", image: shoppingBag.url, alt: "An Affordables shopping bag being handed over" },
];

const POSTS = [
  { image: portraitQuavo.url, alt: "A woman in Quavo blue-light frames", href: instagram("reel/DgsQT-kOnAv") },
  { image: sunniesCase.url, alt: "Grey round sunglasses with their case", href: instagram("p/DKT7syJt7z2") },
  { image: handover.url, alt: "A customer holding his new glasses", href: instagram("reel/DgppYpJAYyb") },
  { image: frameTortoise.url, alt: "A tortoiseshell frame", href: instagram("p/DJB3ek7ptXA") },
  { image: portraitAdjust.url, alt: "A woman adjusting her glasses", href: instagram("reel/DgQEBZeh1NN") },
  { image: framesBrowline.url, alt: "Browline frames on a magazine", href: instagram("reel/DIjZFi-K6OM") },
  { image: framesTrio.url, alt: "Three acetate frames", href: instagram("reel/DKg1EpztbQK") },
  { image: shoppingBag.url, alt: "An Affordables shopping bag", href: instagram("reel/DgXW88aRMok") },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function AboutUs() {
  return (
    <Page>
      {/* Opening: a portrait with labelled details, the headline rising over its foot. */}
      <section className={container}>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card px-5 pb-12 pt-8 md:px-10 md:pb-16 md:pt-12">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-[26rem] rounded-full bg-tint/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-[22rem] rounded-full bg-gold/10 blur-3xl" />
          <div className="relative mx-auto w-full max-w-[22rem] md:max-w-[26rem]">
            <div className="anim-rise overflow-hidden rounded-[2rem] bg-muted [mask-image:linear-gradient(to_bottom,black_62%,transparent)]">
              <img src={portraitAdjust.url} alt="A woman adjusting her dark-framed Affordables glasses" width={722} height={962} fetchPriority="high" decoding="async" className="anim-kenburns aspect-[3/4] w-full object-cover" />
            </div>
            <Pin index={0} className="-left-2 top-[24%] sm:-left-24">Fitted by hand</Pin>
            <Pin index={1} className="-right-2 top-[38%] sm:-right-28">Blue-light &amp; photochromic</Pin>
            <Pin index={2} className="left-2 top-[56%] sm:-left-16">Clean · Classy · Confident</Pin>
          </div>
          <div className="relative -mt-16 text-center md:-mt-24">
            <Kicker className="anim-rise">Affordables · Madina, Accra</Kicker>
            <h1 style={{ "--i": 1 } as CSSProperties} className={`${displayTitle} anim-rise mx-auto mt-4 max-w-3xl`}>Eyewear for the <Accent>effortlessly sharp.</Accent> Priced for real life.</h1>
            <p style={{ "--i": 2 } as CSSProperties} className="anim-rise mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Frames, sunglasses, prescription lenses and fashion accessories, chosen with care and fitted properly.</p>
            <div style={{ "--i": 3 } as CSSProperties} className="anim-rise mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/store" className={primaryButton}>Browse Our Collections <ArrowRight className="size-4" aria-hidden /></Link>
              <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className={ghostButton}><MessageCircle className="size-4" aria-hidden /> Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section aria-labelledby="story-title" className={`${container} mt-24 grid gap-12 md:mt-32 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16`}>
        <Reveal className="min-w-0">
          <Kicker>Our story</Kicker>
          <h2 id="story-title" className={`${sectionHeading} mt-4`}>Frames, lenses <Accent>and the fitting.</Accent></h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">Affordables is an eyewear shop in Madina, Accra. We sell optical frames, sunglasses and prescription lenses, alongside wallets, watches and other accessory essentials.</p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">We do more than hand over a frame. When you order prescription glasses, we take the time to cut and fit your lenses neatly, one lens at a time, so they sit just right.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:max-w-lg">
            {FACTS.map((fact) => (
              <li key={fact.label} className="rounded-2xl border border-border bg-card p-4">
                <fact.icon className="size-4 text-tint" aria-hidden />
                <p className="mt-3 text-xs text-muted-foreground">{fact.label}</p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">{fact.value}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="relative min-w-0 pb-10 pr-6 sm:pr-16">
          <div className="grid grid-cols-[1.25fr_1fr] items-start gap-3 md:gap-4">
            <Reveal>
              <figure className="scroll-unveil overflow-hidden rounded-[1.75rem] bg-muted">
                <img src={lensFitting.url} alt="A lens being fitted by hand at Affordables" width={720} height={620} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
              </figure>
              <p className="mt-3 text-sm font-semibold text-foreground">Fitted by hand</p>
              <p className="text-sm text-muted-foreground">Every prescription lens is cut and set in our shop.</p>
            </Reveal>
            <Reveal delay={120}>
              <figure className="scroll-unveil overflow-hidden rounded-[1.75rem] bg-muted">
                <img src={sunniesCase.url} alt="Grey round sunglasses beside their Affordables case" width={1280} height={960} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
              </figure>
            </Reveal>
          </div>
          <div style={{ "--tilt": "-9deg" } as CSSProperties} className="anim-float absolute -bottom-2 right-0 w-[46%] max-w-[15rem] overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-(--shadow-float)">
            <img src={frameTortoise.url} alt="A tortoiseshell acetate frame" width={1024} height={1000} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Frames */}
      <section aria-labelledby="frames-title" className={`${container} mt-24 md:mt-32`}>
        <SectionIntro id="frames-title" kicker="The collection" title={<>Frames for however <Accent>you see</Accent> the world.</>} text="Every pair can be worn as it is or fitted with prescription, blue-light or photochromic lenses." />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {PICKS.map((item, index) => <Reveal key={item.key} delay={index * 80} className={`flex w-full ${index === 2 ? "max-md:hidden" : ""}`}><ProductCard item={item} /></Reveal>)}
        </div>
        <div className="mt-8 text-center"><Link to="/store" className={ghostButton}>View all eyewear <ArrowRight className="size-4" aria-hidden /></Link></div>
      </section>

      {/* Try-on */}
      <section aria-labelledby="tryon-title" className={`${container} mt-24 md:mt-32`}>
        <SectionIntro id="tryon-title" kicker="Virtual try-on" title={<>See it on your face <Accent>before</Accent> it&rsquo;s in your cart.</>} text="Upload a photo and see how our frames look on you before you buy." />
        <Reveal className="relative mt-10 overflow-hidden rounded-[2.5rem] bg-muted">
          <img src={portraitQuavo.url} alt="A woman smiling in Quavo frames" width={722} height={720} loading="lazy" decoding="async" className="scroll-settle aspect-[4/5] w-full object-cover object-top sm:aspect-[16/9]" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-panel/85 via-panel/10 to-transparent" />
          <Pin index={0} className="left-[8%] top-[14%]">Quavo Frames</Pin>
          <Pin index={1} className="right-[6%] top-[30%]">Blue-light filtering</Pin>
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-panel-foreground md:p-10">
            <p className="max-w-sm text-lg font-semibold leading-snug tracking-tight md:text-2xl">Pick a frame, upload a photo, find your match.</p>
            <Link to="/virtual-try-on" className="inline-flex h-12 items-center gap-2 rounded-full bg-panel-foreground px-6 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5"><ScanFace className="size-4" aria-hidden /> Try Frames Now</Link>
          </div>
        </Reveal>
      </section>

      {/* Four moves */}
      <section aria-labelledby="moves-title" className={`${container} mt-24 md:mt-32`}>
        <SectionIntro id="moves-title" kicker="How to order" title={<>From message to doorstep <Accent>in four moves.</Accent></>} />
        <ol className="relative mx-auto mt-12 grid max-w-3xl gap-8 md:gap-10">
          <span aria-hidden className="absolute bottom-10 left-10 top-10 w-px bg-border md:left-14" />
          {MOVES.map((move, index) => (
            <li key={move.title}>
              <Reveal delay={index * 90} className="group relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 md:gap-8">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-full border-4 border-background bg-muted ring-1 ring-border md:size-28">
                  <img src={move.image} alt={move.alt} width={224} height={224} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
                </span>
                <span className="min-w-0">
                  <span className="text-xs font-semibold tabular-nums tracking-[0.18em] text-tint">{String(index + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block text-xl font-semibold tracking-tight text-foreground md:text-2xl">{move.title}</span>
                  <span className="mt-1.5 block max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{move.text}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/store" className={primaryButton}>Shop Now</Link>
          <Link to="/guides/ordering-prescription-glasses" className={ghostButton}>Read the ordering guide</Link>
        </div>
      </section>

      {/* Customers */}
      <section aria-labelledby="customers-title" className={`${container} mt-24 md:mt-32`}>
        <SectionIntro id="customers-title" kicker="From our customers" title={<>Straight from <Accent>their camera roll.</Accent></>} text="Customers send us their unboxings and first wears, and we share them on our page." />
        <div className="mt-10 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)]">
          <Reveal>
            <a href={instagram("reel/DgpyoVmI5DM")} target="_blank" rel="noopener noreferrer" className={`group relative block overflow-hidden rounded-[1.75rem] bg-muted ${focus}`}>
              <img src={unboxing.url} alt="A customer's unboxing: glasses in a pouch beside a soft case" width={720} height={860} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
              <span className="glass-chip absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium">A customer&rsquo;s unboxing <ArrowUpRight className="size-3.5" aria-hidden /></span>
            </a>
          </Reveal>
          <Reveal delay={90} className="flex">
            <div className="flex w-full flex-col justify-between rounded-[1.75rem] bg-panel p-7 text-panel-foreground md:p-9">
              <p className="text-2xl font-semibold leading-snug tracking-tight md:text-3xl">There&rsquo;s something extra special about receiving videos like this from our customers.</p>
              <div className="mt-8">
                <p className="text-sm text-panel-foreground/65">From our Instagram page, December 2026</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link to="/reviews" className="inline-flex h-11 items-center gap-2 rounded-full bg-panel-foreground px-5 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5">Read customer reviews</Link>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <a href={instagram("reel/DgppYpJAYyb")} target="_blank" rel="noopener noreferrer" className={`group relative block overflow-hidden rounded-[1.75rem] bg-muted ${focus}`}>
              <img src={handover.url} alt="A customer holding his new glasses outside" width={722} height={940} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
              <span className="glass-chip absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium">New pair, first wear <ArrowUpRight className="size-3.5" aria-hidden /></span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* On our page */}
      <section aria-labelledby="page-title" className="mt-24 md:mt-32">
        <div className={container}><SectionIntro id="page-title" kicker="On Instagram" title={<>Our glasses, <Accent>out in the world.</Accent></>} /></div>
        <ul className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:gap-4 md:px-8 xl:justify-center">
          {POSTS.map((post, index) => (
            <li key={post.href} className="w-40 shrink-0 snap-start sm:w-48">
              <Reveal delay={(index % 6) * 60}>
                <a href={post.href} target="_blank" rel="noopener noreferrer" className={`group relative block overflow-hidden rounded-[1.5rem] bg-muted ${focus} ${index % 2 ? "md:mt-8" : ""}`}>
                  <img src={post.image} alt={post.alt} width={384} height={512} loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
                  <span className="glass-chip absolute right-3 top-3 grid size-8 place-items-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><ArrowUpRight className="size-4" aria-hidden /></span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <SocialCards title={<>Follow along, <Accent>or just say hello.</Accent></>} text="New frames and offers land on our pages first. Orders and questions are answered on WhatsApp." />
    </Page>
  );
}
