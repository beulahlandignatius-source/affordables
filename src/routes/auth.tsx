import { useEffect } from "react";
import { useRef } from "react";
import type { MouseEvent as ImportedMouseEvent } from "react";
import type { CSSProperties } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/auth.css?raw";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{"title": "Sign In — Affordables"}, {"name": "description", "content": "Sign in or register for your AffordablesGH customer account."}, {"property": "og:title", "content": "Sign In — Affordables"}, {"property": "og:description", "content": "Sign in or register for your AffordablesGH customer account."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "limit", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
  const [accountTab, setAccountTab] = useState("login");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { menuOpen, onMenuToggle, onSearch, onHelp, overlay, closeOverlay } = useImportedChrome();
  const [installOpen, setInstallOpen] = useState(false);
  const [activeSlide0, setActiveSlide0] = useState(0);
  const [activeSlide1, setActiveSlide1] = useState(0);
  const carouselContent0 = (<>
{activeSlide1 === 0 && <Fragment key={0}>
<input type="hidden" name="standalone" defaultValue="0" />
<div className={"\x73pace-y-2"}>
  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-4" htmlFor="formsnap-1">Email</label>
  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="email" placeholder="you@example.com" autoCapitalize="none" autoComplete="email" autoCorrect="off" required id="formsnap-1" name="email" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-5" aria-live="assertive" />
</div>
<div className={"\x73pace-y-2"} data-site-import-carousel-root="2">
  <div className={"\x66lex \x69tems-center \x6austify-between"}>
    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-9" htmlFor="formsnap-6">Password</label>
    <a className={"\x74ext-xs \x74ext-primary \x68over:\x75nderline"} href="/auth/forgot-password/request">Forgot password?</a>
  </div>
  <div className={"\x72elative"}>
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button onClick={() => setPasswordVisible(v => !v)} type="button" aria-label={passwordVisible ? "Hide password" : "Show password"} className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </button>
  </div>
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-10" aria-live="assertive" />
</div>
<div className={"\x66lex \x69tems-center \x73pace-x-2"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide1(index => (index + -1 + 2) % 2); }} className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="rememberme" role="checkbox" type="button" aria-checked="true" aria-required="false" aria-readonly="false" data-state="checked">
    <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35"}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  </button>
  <input type="checkbox" name="rememberme" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} defaultValue="on" />
  <label htmlFor="rememberme" className={"\x74ext-sm \x74ext-gray-600"}>Remember me for 30 days</label>
</div>
<button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="submit">{" "}Sign In </button>
<div className={"\x73pace-y-2"}>
  <div className={"\x66lex \x69tems-center \x67ap-3 \x74ext-xs \x74ext-muted-foreground"} aria-hidden="true"><span className={"\x68-px \x66lex-1 \x62g-gray-200"} /> or <span className={"\x68-px \x66lex-1 \x62g-gray-200"} /></div>
  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="button"> Sign in with a passkey</button>
</div>
</Fragment>}
{activeSlide1 === 1 && <Fragment key={1}>
<input type="hidden" name="standalone" defaultValue="0" />
<div className={"\x73pace-y-2"}>
  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-4" htmlFor="formsnap-1">Email</label>
  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="email" placeholder="you@example.com" autoCapitalize="none" autoComplete="email" autoCorrect="off" required id="formsnap-1" name="email" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-5" aria-live="assertive" />
</div>
<div className={"\x73pace-y-2"} data-site-import-carousel-root="2">
  <div className={"\x66lex \x69tems-center \x6austify-between"}>
    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-9" htmlFor="formsnap-6">Password</label>
    <a className={"\x74ext-xs \x74ext-primary \x68over:\x75nderline"} href="/auth/forgot-password/request">Forgot password?</a>
  </div>
  <div className={"\x72elative"}>
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button onClick={() => setPasswordVisible(v => !v)} type="button" aria-label={passwordVisible ? "Hide password" : "Show password"} className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </button>
  </div>
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-10" aria-live="assertive" />
</div>
<div className={"\x66lex \x69tems-center \x73pace-x-2"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide1(index => (index + -1 + 2) % 2); }} className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="rememberme" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
    <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35 \x74ext-transparent"}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  </button>
  <input type="checkbox" name="rememberme" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} defaultValue="on" />
  <label htmlFor="rememberme" className={"\x74ext-sm \x74ext-gray-600"}>Remember me for 30 days</label>
</div>
<button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="submit">{" "}Sign In </button>
<div className={"\x73pace-y-2"}>
  <div className={"\x66lex \x69tems-center \x67ap-3 \x74ext-xs \x74ext-muted-foreground"} aria-hidden="true"><span className={"\x68-px \x66lex-1 \x62g-gray-200"} /> or <span className={"\x68-px \x66lex-1 \x62g-gray-200"} /></div>
  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="button"> Sign in with a passkey</button>
</div>
</Fragment>}
</>);
  const carouselContent1 = (<>
{activeSlide1 === 0 && <Fragment key={0}>
<input type="hidden" name="standalone" defaultValue="0" />
<div className={"\x73pace-y-2"}>
  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-4" htmlFor="formsnap-1">Email</label>
  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="email" placeholder="you@example.com" autoCapitalize="none" autoComplete="email" autoCorrect="off" required id="formsnap-1" name="email" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-5" aria-live="assertive" />
</div>
<div className={"\x73pace-y-2"} data-site-import-carousel-root="2">
  <div className={"\x66lex \x69tems-center \x6austify-between"}>
    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-9" htmlFor="formsnap-6">Password</label>
    <a className={"\x74ext-xs \x74ext-primary \x68over:\x75nderline"} href="/auth/forgot-password/request">Forgot password?</a>
  </div>
  <div className={"\x72elative"}>
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button onClick={() => setPasswordVisible(v => !v)} type="button" aria-label={passwordVisible ? "Hide password" : "Show password"} className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </button>
  </div>
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-10" aria-live="assertive" />
</div>
<div className={"\x66lex \x69tems-center \x73pace-x-2"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide1(index => (index + -1 + 2) % 2); }} className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="rememberme" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
    <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35 \x74ext-transparent"}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  </button>
  <input type="checkbox" name="rememberme" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} defaultValue="on" />
  <label htmlFor="rememberme" className={"\x74ext-sm \x74ext-gray-600"}>Remember me for 30 days</label>
</div>
<button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="submit">{" "}Sign In </button>
<div className={"\x73pace-y-2"}>
  <div className={"\x66lex \x69tems-center \x67ap-3 \x74ext-xs \x74ext-muted-foreground"} aria-hidden="true"><span className={"\x68-px \x66lex-1 \x62g-gray-200"} /> or <span className={"\x68-px \x66lex-1 \x62g-gray-200"} /></div>
  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="button"> Sign in with a passkey</button>
</div>
</Fragment>}
{activeSlide1 === 1 && <Fragment key={1}>
<input type="hidden" name="standalone" defaultValue="0" />
<div className={"\x73pace-y-2"}>
  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-4" htmlFor="formsnap-1">Email</label>
  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="email" placeholder="you@example.com" autoCapitalize="none" autoComplete="email" autoCorrect="off" required id="formsnap-1" name="email" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-5" aria-live="assertive" />
</div>
<div className={"\x73pace-y-2"} data-site-import-carousel-root="2">
  <div className={"\x66lex \x69tems-center \x6austify-between"}>
    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-9" htmlFor="formsnap-6">Password</label>
    <a className={"\x74ext-xs \x74ext-primary \x68over:\x75nderline"} href="/auth/forgot-password/request">Forgot password?</a>
  </div>
  <div className={"\x72elative"}>
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button onClick={() => setPasswordVisible(v => !v)} type="button" aria-label={passwordVisible ? "Hide password" : "Show password"} className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </button>
  </div>
  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-10" aria-live="assertive" />
</div>
<div className={"\x66lex \x69tems-center \x73pace-x-2"}>
  <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide1(index => (index + -1 + 2) % 2); }} className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="rememberme" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
    <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35 \x74ext-transparent"}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  </button>
  <input type="checkbox" name="rememberme" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} defaultValue="on" />
  <label htmlFor="rememberme" className={"\x74ext-sm \x74ext-gray-600"}>Remember me for 30 days</label>
</div>
<button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="submit">{" "}Sign In </button>
<div className={"\x73pace-y-2"}>
  <div className={"\x66lex \x69tems-center \x67ap-3 \x74ext-xs \x74ext-muted-foreground"} aria-hidden="true"><span className={"\x68-px \x66lex-1 \x62g-gray-200"} /> or <span className={"\x68-px \x66lex-1 \x62g-gray-200"} /></div>
  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-background \x73hadow-xs \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x62g-input/\x330 \x64ark:\x62order-input \x64ark:\x68over:\x62g-input/\x350 \x62order \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="button"> Sign in with a passkey</button>
</div>
</Fragment>}
</>);
  const carouselContent2 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} />
<div className={"\x72elative \x63ontainer \x66lex \x6din-h-screen \x66lex-col \x69tems-center \x6austify-center \x6dd:\x67rid \x6cg:\x6dax-w-none \x6cg:\x67rid-cols-2 \x6cg:\x70x-0"}>
  <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x61bsolute \x74op-4 \x72ight-20 \x6dd:\x74op-8 \x6dd:\x72ight-20"} data-slot="button" href="#">{" "}Login</a>
  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x73ize-9 group \x72ounded-full \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x61bsolute \x74op-4 \x72ight-4 \x62order \x62g-gray-600 \x6dd:\x74op-8 \x6dd:\x72ight-8 \x64ark:\x62g-gray-400"} type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"}>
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
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"}>
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
    </svg>
  </button>
  <div className={"\x72elative \x68idden \x68-full \x66lex-col \x62g-muted \x70-10 \x74ext-white \x6cg:\x66lex \x64ark:\x62order-r"}>
    <div className={"\x61bsolute \x69nset-0 \x62g-cover"} style={{ backgroundImage: "url(\"/site-assets/abb1c448fe50fcd9.avif\")" }} />
    <div className={"\x72elative \x7a-20 \x66lex \x69tems-center \x74ext-lg \x66ont-medium"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white "} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"\x68-10 \x77-auto"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
    </div>
    <div className={"\x72elative \x7a-20 \x6dt-auto"} />
  </div>
  <div className={"\x66lex \x66lex-col \x6austify-center \x6cg:\x70-8"}>
    <div className={"\x6dx-auto \x66lex \x77-full \x66lex-col \x6austify-center \x73pace-y-6 \x73m:\x77-[\x3450px]"}>
      <div className={"\x66lex \x66lex-col \x73pace-y-2 \x74ext-center"}>
        <h1 className={"\x74ext-2xl \x66ont-semibold \x74racking-tight"}>Welcome to Affordables</h1>
        <p className={"\x74ext-sm \x74ext-muted-foreground"}>Enter your email below to login or register to create a new account</p>
      </div>
      <div className={"\x72ounded-lg \x74ext-card-foreground \x6fverflow-hidden \x62order-0 \x62g-white/\x380 \x73hadow-lg \x62ackdrop-blur-xs \x64ark:\x62g-stone-900"}>
        <div className={"\x77-full"} id="bits-s2" data-orientation="horizontal">
          <div className={"\x68-10 \x69tems-center \x6austify-center \x70-1 \x74ext-muted-foreground \x67rid \x77-full \x67rid-cols-2 \x72ounded-none \x62g-primary/\x35"} id="bits-s3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
            <button onClick={() => setAccountTab("login")} className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s4" role="tab" data-orientation="horizontal" aria-selected={accountTab === "login"} data-state={accountTab === "login" ? "active" : "inactive"} tabIndex={0} type="button" aria-controls="bits-s6" data-site-import-carousel-tab="0-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-log-in \x6dr-2 \x68-4 \x77-4"}><path d="m10 17 5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /></svg> Login</button>
            <button onClick={() => setAccountTab("register")} className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s5" role="tab" data-orientation="horizontal" aria-selected={accountTab === "register"} data-state={accountTab === "register" ? "active" : "inactive"} tabIndex={0} type="button" aria-controls="bits-s10" data-site-import-carousel-tab="0-1"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user-plus \x6dr-2 \x68-4 \x77-4"}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" x2="19" y1="8" y2="14" /><line x1="22" x2="16" y1="11" y2="11" /></svg> Register</button>
          </div>
          <div className={"\x70-6"} data-site-import-carousel-root="3">
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-\x6dt-0"} id="bits-s6" role="tabpanel" hidden={accountTab !== "login"} tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-s4">
              <form className={"\x73pace-y-4"} method="POST" data-site-import-carousel-root="1">{carouselContent0}</form>
            </div>
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-\x6dt-0"} id="bits-s10" role="tabpanel" hidden={accountTab !== "register"} tabIndex={0} data-orientation="horizontal" aria-labelledby="bits-s5">
              <form className={"\x73pace-y-4"} method="POST">
                <div className={"\x73pace-y-2"}>
                  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-14" htmlFor="formsnap-11">Full Name</label>
                  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="text" placeholder="John Doe" autoCapitalize="none" autoComplete="name" autoCorrect="off" required id="formsnap-11" name="full_name" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-15" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-19" htmlFor="formsnap-16">Email</label>
                  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="email" placeholder="you@example.com" autoCapitalize="none" autoComplete="email" autoCorrect="off" required id="formsnap-16" name="email" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-20" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-24" htmlFor="formsnap-21">Phone</label>
                  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="tel" placeholder="+233 123 456 789" autoComplete="tel" required id="formsnap-21" name="phone" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-25" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x6austify-between"}>
                    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-29" htmlFor="formsnap-26">Password</label>
                  </div>
                  <div className={"\x72elative"}>
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="new-password" required id="formsnap-26" name="password" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                    <button onClick={() => setPasswordVisible(v => !v)} type="button" aria-label={passwordVisible ? "Hide password" : "Show password"} className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-30" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x6austify-between"}>
                    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-34" htmlFor="formsnap-31">Password Confirmation</label>
                  </div>
                  <div className={"\x72elative"}>
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="new-password" required id="formsnap-31" name="password_confirmation" aria-required="true" {...({ enterkeyhint: "done" } as any)} />
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-35" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x73pace-x-2"}>
                    <button onClick={() => setTermsAccepted(v => !v)} className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="terms" role="checkbox" type="button" aria-checked={termsAccepted} aria-required="false" aria-readonly="false" data-state={termsAccepted ? "checked" : "unchecked"}>
                      <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35 \x74ext-transparent"}>
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                    </button>
                    <input type="checkbox" name="terms" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} checked={termsAccepted} readOnly data-site-import-responsive="125" />
                    <label className={"\x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive \x74ext-sm \x74ext-gray-600"} id="formsnap-39" htmlFor="formsnap-36">I agree to the <a className={"\x74ext-primary \x68over:\x75nderline"} href="/terms">Terms of Service</a> and <a className={"\x74ext-primary \x68over:\x75nderline"} href="/privacy-policy">Privacy Policy</a></label>
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-40" aria-live="assertive" />
                </div>
                <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="submit">{" "}Create Account </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <p className={"\x70x-8 \x74ext-center \x74ext-sm \x74ext-muted-foreground"}>By clicking continue, you agree to our <a className={"\x75nderline \x75nderline-offset-4 \x68over:\x74ext-primary"} href="/terms">Terms of Service</a> and <a className={"\x75nderline \x75nderline-offset-4 \x68over:\x74ext-primary"} href="/privacy-policy">Privacy Policy.</a></p>
    </div>
  </div>
</div>
<button onClick={onHelp} type="button" aria-label="Help" className={"help-button \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x69nline-flex \x6din-h-11 \x69tems-center \x67ap-2 \x72ounded-full \x62order \x62g-background \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-question-mark \x73ize-5"} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} />
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" className={"svelte-nbs0zk"} />
<div className={"\x72elative \x63ontainer \x66lex \x6din-h-screen \x66lex-col \x69tems-center \x6austify-center \x6dd:\x67rid \x6cg:\x6dax-w-none \x6cg:\x67rid-cols-2 \x6cg:\x70x-0"}>
  <a className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x61bsolute \x74op-4 \x72ight-20 \x6dd:\x74op-8 \x6dd:\x72ight-20"} data-slot="button" href="#">{" "}Login</a>
  <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x73ize-9 group \x72ounded-full \x64ark:\x68over:\x62g-white/\x310 [&\x5fsvg]:\x73ize-[\x31.\x33rem] \x61bsolute \x74op-4 \x72ight-4 \x62order \x62g-gray-600 \x6dd:\x74op-8 \x6dd:\x72ight-8 \x64ark:\x62g-gray-400"} type="button" id="bits-s1" aria-haspopup="dialog" aria-expanded="false" data-state="closed" aria-label="Appearance: Auto" title="Appearance: Auto">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-sun \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-100 \x72otate-0 \x73troke-brand \x73troke-2 \x74ransition-all \x64ark:\x73cale-0 \x64ark:\x2drotate-90"}>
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
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-moon \x61bsolute \x68-[\x31.\x32rem] \x77-[\x31.\x32rem] \x73cale-0 \x72otate-90 \x73troke-white \x67roup-hover:\x73troke-white \x74ransition-all \x64ark:\x73cale-100 \x64ark:\x72otate-0"}>
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
    </svg>
  </button>
  <div className={"\x72elative \x68idden \x68-full \x66lex-col \x62g-muted \x70-10 \x74ext-white \x6cg:\x66lex \x64ark:\x62order-r"}>
    <div className={"\x61bsolute \x69nset-0 \x62g-cover"} style={{ backgroundImage: "url(\"/site-assets/abb1c448fe50fcd9.avif\")" }} />
    <div className={"\x72elative \x7a-20 \x66lex \x69tems-center \x74ext-lg \x66ont-medium"}>
      <a className={"\x66lex-none \x74ext-xl \x66ont-semibold \x66ocus:\x6fpacity-80 \x66ocus:\x6futline-hidden \x64ark:\x74ext-white "} href="/">
        <picture>
          <source srcSet="/site-assets/7f38a3fb73c96b23.avif 450w" type="image/avif" />
          <source srcSet="/site-assets/b74577a7185781b7.webp 450w" type="image/webp" />
          <img className={"\x68-10 \x77-auto"} src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width="450" height="149" />
        </picture>
      </a>
    </div>
    <div className={"\x72elative \x7a-20 \x6dt-auto"} />
  </div>
  <div className={"\x66lex \x66lex-col \x6austify-center \x6cg:\x70-8"}>
    <div className={"\x6dx-auto \x66lex \x77-full \x66lex-col \x6austify-center \x73pace-y-6 \x73m:\x77-[\x3450px]"}>
      <div className={"\x66lex \x66lex-col \x73pace-y-2 \x74ext-center"}>
        <h1 className={"\x74ext-2xl \x66ont-semibold \x74racking-tight"}>Welcome to Affordables</h1>
        <p className={"\x74ext-sm \x74ext-muted-foreground"}>Enter your email below to login or register to create a new account</p>
      </div>
      <div className={"\x72ounded-lg \x74ext-card-foreground \x6fverflow-hidden \x62order-0 \x62g-white/\x380 \x73hadow-lg \x62ackdrop-blur-xs \x64ark:\x62g-stone-900"}>
        <div className={"\x77-full"} id="bits-s2" data-orientation="horizontal">
          <div className={"\x68-10 \x69tems-center \x6austify-center \x70-1 \x74ext-muted-foreground \x67rid \x77-full \x67rid-cols-2 \x72ounded-none \x62g-primary/\x35"} id="bits-s3" role="tablist" aria-orientation="horizontal" data-orientation="horizontal">
            <button onClick={() => setAccountTab("login")} className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s4" role="tab" data-orientation="horizontal" aria-selected={accountTab === "login"} data-state={accountTab === "login" ? "active" : "inactive"} tabIndex={0} type="button" aria-controls="bits-s6" data-site-import-carousel-tab="0-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-log-in \x6dr-2 \x68-4 \x77-4"}><path d="m10 17 5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /></svg> Login</button>
            <button onClick={() => setAccountTab("register")} className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s5" role="tab" data-orientation="horizontal" aria-selected={accountTab === "register"} data-state={accountTab === "register" ? "active" : "inactive"} tabIndex={0} type="button" aria-controls="bits-s10" data-site-import-carousel-tab="0-1"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user-plus \x6dr-2 \x68-4 \x77-4"}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" x2="19" y1="8" y2="14" /><line x1="22" x2="16" y1="11" y2="11" /></svg> Register</button>
          </div>
          <div className={"\x70-6"} data-site-import-carousel-root="3">
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-\x6dt-0"} id="bits-s6" role="tabpanel" hidden={accountTab !== "login"} tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-s4">
              <form className={"\x73pace-y-4"} method="POST" data-site-import-carousel-root="1">{carouselContent1}</form>
            </div>
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-\x6dt-0"} id="bits-s10" role="tabpanel" hidden={accountTab !== "register"} tabIndex={0} data-orientation="horizontal" aria-labelledby="bits-s5">
              <form className={"\x73pace-y-4"} method="POST">
                <div className={"\x73pace-y-2"}>
                  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-14" htmlFor="formsnap-11">Full Name</label>
                  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="text" placeholder="John Doe" autoCapitalize="none" autoComplete="name" autoCorrect="off" required id="formsnap-11" name="full_name" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-15" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-19" htmlFor="formsnap-16">Email</label>
                  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="email" placeholder="you@example.com" autoCapitalize="none" autoComplete="email" autoCorrect="off" required id="formsnap-16" name="email" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-20" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-24" htmlFor="formsnap-21">Phone</label>
                  <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="tel" placeholder="+233 123 456 789" autoComplete="tel" required id="formsnap-21" name="phone" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-25" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x6austify-between"}>
                    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-29" htmlFor="formsnap-26">Password</label>
                  </div>
                  <div className={"\x72elative"}>
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="new-password" required id="formsnap-26" name="password" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                    <button onClick={() => setPasswordVisible(v => !v)} type="button" aria-label={passwordVisible ? "Hide password" : "Show password"} className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-eye"}>
                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-30" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x6austify-between"}>
                    <label className={"\x74ext-sm \x6ceading-none \x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive"} id="formsnap-34" htmlFor="formsnap-31">Password Confirmation</label>
                  </div>
                  <div className={"\x72elative"}>
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type={passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="new-password" required id="formsnap-31" name="password_confirmation" aria-required="true" {...({ enterkeyhint: "done" } as any)} />
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-35" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x73pace-x-2"}>
                    <button onClick={() => setTermsAccepted(v => !v)} className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="terms" role="checkbox" type="button" aria-checked={termsAccepted} aria-required="false" aria-readonly="false" data-state={termsAccepted ? "checked" : "unchecked"}>
                      <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35 \x74ext-transparent"}>
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                    </button>
                    <input type="checkbox" name="terms" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} checked={termsAccepted} readOnly />
                    <label className={"\x66ont-medium \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70 \x64ata-[\x66s-error]:\x74ext-destructive \x74ext-sm \x74ext-gray-600"} id="formsnap-39" htmlFor="formsnap-36">I agree to the <a className={"\x74ext-primary \x68over:\x75nderline"} href="/terms">Terms of Service</a> and <a className={"\x74ext-primary \x68over:\x75nderline"} href="/privacy-policy">Privacy Policy</a></label>
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-40" aria-live="assertive" />
                </div>
                <button data-slot="button" className={"\x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x6futline-none \x74ransition-all \x66ocus-visible:\x72ing-[\x33px] \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-disabled:\x70ointer-events-none \x61ria-disabled:\x6fpacity-50 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62g-primary \x74ext-primary-foreground \x73hadow-xs \x68over:\x62g-primary/\x390 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x77-full"} type="submit">{" "}Create Account </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <p className={"\x70x-8 \x74ext-center \x74ext-sm \x74ext-muted-foreground"}>By clicking continue, you agree to our <a className={"\x75nderline \x75nderline-offset-4 \x68over:\x74ext-primary"} href="/terms">Terms of Service</a> and <a className={"\x75nderline \x75nderline-offset-4 \x68over:\x74ext-primary"} href="/privacy-policy">Privacy Policy.</a></p>
    </div>
  </div>
</div>
<button onClick={onHelp} type="button" aria-label="Help" className={"help-button \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x69nline-flex \x6din-h-11 \x69tems-center \x67ap-2 \x72ounded-full \x62order \x62g-background \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-circle-question-mark \x73ize-5"} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
  <span>Help</span>
</button>
<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} />
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
      <ImportedDialogs overlay={overlay} onClose={closeOverlay} />
      <div style={{ display: "contents" }} data-site-import-carousel-root="0">{carouselContent2}</div>

    </>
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

