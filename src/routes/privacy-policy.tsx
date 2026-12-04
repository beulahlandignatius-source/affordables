import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/privacy-policy.css?raw";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Affordables" }] }),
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
  <main data-app-page-main="" className={"\x67row"}>
    <main className={"\x67row \x70t-24"}>
      <div className={"\x62g-linear-to-r \x66rom-primary \x74o-accent \x70y-16 \x74ext-white \x64ark:\x66rom-stone-950 \x64ark:\x74o-accent/\x360"}>
        <div className={"\x63ontainer \x6dx-auto \x70x-4 \x74ext-center"}>
          <h1 className={"\x6db-4 \x74ext-4xl \x66ont-bold \x64ark:\x74ext-brand-100/\x370"}>Privacy Policy</h1>
        </div>
      </div>
      <div className={"\x63ontainer \x6dx-auto \x6dax-w-4xl \x70x-4 \x70y-12"}>
        <div className={"legal-text \x73pace-y-4 \x74ext-gray-700 \x64ark:\x74ext-gray-300"}>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Who we are</h3>
          <p className={"\x6ceading-relaxed"}>Affordables (AffordablesGH) sells eyewear online and in our Ghana store. Our contact details are on the Contact Us page.</p>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>What we collect</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>Account details: your name, email address, phone number and password. Your password is stored only as a one-way hash, never as plain text.</li>
            <li>Delivery and billing addresses, wishlist items and unpaid carts.</li>
            <li>Orders and invoices: what you bought, the prices, your delivery or pickup choice, and the payment reference from our payment providers (Paystack, Flutterwave and MTN Mobile Money). We never store your full card number.</li>
            <li>Prescription orders: at checkout you tell us that your order needs a prescription, and we flag the order. Our team then continues the order with you on WhatsApp. Our website does not ask for, upload or store your prescription, lens values or any other medical details. The WhatsApp chat is governed by WhatsApp's own terms and privacy policy.</li>
            <li>Reviews you write, and any photos you attach to them.</li>
            <li>When you use our mobile app: a push notification identity and basic device information.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Why we use it</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>To take and deliver your orders, take payment, send invoices and receipts, and tell you where your order is.</li>
            <li>To fill a prescription order, which our team continues with you on WhatsApp.</li>
            <li>To keep your account secure and to prevent fraud.</li>
            <li>To answer your messages.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>What we do not do</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>We do not use your data for tracking or advertising.</li>
            <li>We never use prescription orders for marketing.</li>
            <li>Our virtual try-on works on your device. The camera image and any photo you use for it are never uploaded or saved by us. A snapshot is saved only if you choose to download it.</li>
            <li>We send marketing messages only if you opt in, and you can opt out at any time.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>How long we keep it</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>Orders and invoices are kept for as long as we need them for accounting and tax records.</li>
            <li>When you delete your account, we remove your personal details, delete your saved addresses, wishlist and unpaid carts, and keep your orders and the invoices we already issued, because we must keep our sales records. Your reviews stay and show "Former customer". Invoices keep the name and contact details printed on them when they were issued.</li>
            <li>We keep a deletion record that holds your email address and phone number, encrypted, for 24 months, so that we can deal with fraud and legal claims. It is then deleted automatically.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Your rights</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>You can see and correct your details in your account.</li>
            <li>You can delete your account from your account settings, or on the delete account page at /delete-account.</li>
            <li>For any other request about your data, contact us.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Who we share it with</h3>
          <p className={"\x6ceading-relaxed"}>We share your data only with the providers that run our payments, website, email and mobile app for us. We do not sell it.</p>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Changes to this policy</h3>
          <p className={"\x6ceading-relaxed"}>When we change this policy, we will update this page and the date of the change.</p>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Privacy Policy</a>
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
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Privacy Policy — Affordables</div>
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
  <main data-app-page-main="" className={"\x67row"}>
    <main className={"\x67row \x70t-24"}>
      <div className={"\x62g-linear-to-r \x66rom-primary \x74o-accent \x70y-16 \x74ext-white \x64ark:\x66rom-stone-950 \x64ark:\x74o-accent/\x360"}>
        <div className={"\x63ontainer \x6dx-auto \x70x-4 \x74ext-center"}>
          <h1 className={"\x6db-4 \x74ext-4xl \x66ont-bold \x64ark:\x74ext-brand-100/\x370"}>Privacy Policy</h1>
        </div>
      </div>
      <div className={"\x63ontainer \x6dx-auto \x6dax-w-4xl \x70x-4 \x70y-12"}>
        <div className={"legal-text \x73pace-y-4 \x74ext-gray-700 \x64ark:\x74ext-gray-300"}>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Who we are</h3>
          <p className={"\x6ceading-relaxed"}>Affordables (AffordablesGH) sells eyewear online and in our Ghana store. Our contact details are on the Contact Us page.</p>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>What we collect</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>Account details: your name, email address, phone number and password. Your password is stored only as a one-way hash, never as plain text.</li>
            <li>Delivery and billing addresses, wishlist items and unpaid carts.</li>
            <li>Orders and invoices: what you bought, the prices, your delivery or pickup choice, and the payment reference from our payment providers (Paystack, Flutterwave and MTN Mobile Money). We never store your full card number.</li>
            <li>Prescription orders: at checkout you tell us that your order needs a prescription, and we flag the order. Our team then continues the order with you on WhatsApp. Our website does not ask for, upload or store your prescription, lens values or any other medical details. The WhatsApp chat is governed by WhatsApp's own terms and privacy policy.</li>
            <li>Reviews you write, and any photos you attach to them.</li>
            <li>When you use our mobile app: a push notification identity and basic device information.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Why we use it</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>To take and deliver your orders, take payment, send invoices and receipts, and tell you where your order is.</li>
            <li>To fill a prescription order, which our team continues with you on WhatsApp.</li>
            <li>To keep your account secure and to prevent fraud.</li>
            <li>To answer your messages.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>What we do not do</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>We do not use your data for tracking or advertising.</li>
            <li>We never use prescription orders for marketing.</li>
            <li>Our virtual try-on works on your device. The camera image and any photo you use for it are never uploaded or saved by us. A snapshot is saved only if you choose to download it.</li>
            <li>We send marketing messages only if you opt in, and you can opt out at any time.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>How long we keep it</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>Orders and invoices are kept for as long as we need them for accounting and tax records.</li>
            <li>When you delete your account, we remove your personal details, delete your saved addresses, wishlist and unpaid carts, and keep your orders and the invoices we already issued, because we must keep our sales records. Your reviews stay and show "Former customer". Invoices keep the name and contact details printed on them when they were issued.</li>
            <li>We keep a deletion record that holds your email address and phone number, encrypted, for 24 months, so that we can deal with fraud and legal claims. It is then deleted automatically.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Your rights</h3>
          <ul className={"\x6cist-disc \x73pace-y-2 \x70l-6"}>
            <li>You can see and correct your details in your account.</li>
            <li>You can delete your account from your account settings, or on the delete account page at /delete-account.</li>
            <li>For any other request about your data, contact us.</li>
          </ul>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Who we share it with</h3>
          <p className={"\x6ceading-relaxed"}>We share your data only with the providers that run our payments, website, email and mobile app for us. We do not sell it.</p>
          <h3 className={"\x70t-2 \x74ext-xl \x66ont-semibold \x74ext-gray-900 \x64ark:\x74ext-gray-100"}>Changes to this policy</h3>
          <p className={"\x6ceading-relaxed"}>When we change this policy, we will update this page and the date of the change.</p>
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
              <a className={"\x74ext-sm \x74ext-gray-400 \x74ransition-colors \x68over:\x74ext-white"} href="#">Privacy Policy</a>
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
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties}>Privacy Policy — Affordables</div>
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
