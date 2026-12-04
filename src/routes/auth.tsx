import type { CSSProperties } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/auth.css?raw";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign In — Affordables" }] }),
  staticData: { importedDocument: { html: { "className": "dark", "lang": "en", "style": { colorScheme: "dark" } as import("react").CSSProperties }, body: { "data-site-import-popup-incomplete": "limit", "data-sveltekit-preload-data": "hover" } } },
  component: Index,
});

function Index() {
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
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button type="button" className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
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
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button type="button" className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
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
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button type="button" className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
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
    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="current-password" required id="formsnap-6" name="password" aria-required="true" {...({ enterkeyhint: "go" } as any)} />
    <button type="button" className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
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
            <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-s6" data-site-import-carousel-tab="0-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-log-in \x6dr-2 \x68-4 \x77-4"}><path d="m10 17 5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /></svg> Login</button>
            <button className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s5" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-s10" data-site-import-carousel-tab="0-1"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user-plus \x6dr-2 \x68-4 \x77-4"}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" x2="19" y1="8" y2="14" /><line x1="22" x2="16" y1="11" y2="11" /></svg> Register</button>
          </div>
          <div className={"\x70-6"} data-site-import-carousel-root="3">
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x6dt-0"} id="bits-s6" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-s4">
              <form className={"\x73pace-y-4"} method="POST" data-site-import-carousel-root="1">{carouselContent0}</form>
            </div>
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x6dt-0"} id="bits-s10" role="tabpanel" hidden tabIndex={0} data-orientation="horizontal" aria-labelledby="bits-s5">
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
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="new-password" required id="formsnap-26" name="password" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                    <button type="button" className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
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
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="new-password" required id="formsnap-31" name="password_confirmation" aria-required="true" {...({ enterkeyhint: "done" } as any)} />
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-35" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x73pace-x-2"}>
                    <button className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="terms" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                      <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35 \x74ext-transparent"}>
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                    </button>
                    <input type="checkbox" name="terms" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} defaultValue="on" data-site-import-responsive="125" />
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
<button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 2) % 2); }} type="button" aria-label="Help" className={"help-button \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x69nline-flex \x6din-h-11 \x69tems-center \x67ap-2 \x72ounded-full \x62order \x62g-background \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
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
            <button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s4" role="tab" data-state="active" data-orientation="horizontal" aria-selected="true" tabIndex={0} type="button" aria-controls="bits-s6" data-site-import-carousel-tab="0-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-log-in \x6dr-2 \x68-4 \x77-4"}><path d="m10 17 5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /></svg> Login</button>
            <button className={"\x69nline-flex \x69tems-center \x6austify-center \x70x-3 \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x72ing-offset-background \x74ransition-all \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x64ata-[\x73tate=\x61ctive]:\x74ext-foreground \x64ata-[\x73tate=\x61ctive]:\x73hadow-xs \x72ounded-none \x70y-3 \x64ata-[\x73tate=\x61ctive]:\x62order-b-2 \x64ata-[\x73tate=\x61ctive]:\x62order-primary \x64ata-[\x73tate=\x61ctive]:\x62g-white \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62order-transparent \x64ark:\x64ata-[\x73tate=\x61ctive]:\x62g-stone-900"} id="bits-s5" role="tab" data-orientation="horizontal" aria-selected="false" tabIndex={-1} type="button" aria-controls="bits-s10" data-site-import-carousel-tab="0-1"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-user-plus \x6dr-2 \x68-4 \x77-4"}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" x2="19" y1="8" y2="14" /><line x1="22" x2="16" y1="11" y2="11" /></svg> Register</button>
          </div>
          <div className={"\x70-6"} data-site-import-carousel-root="3">
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x6dt-0"} id="bits-s6" role="tabpanel" tabIndex={0} data-state="active" data-orientation="horizontal" aria-labelledby="bits-s4">
              <form className={"\x73pace-y-4"} method="POST" data-site-import-carousel-root="1">{carouselContent1}</form>
            </div>
            <div className={"\x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x6dt-0"} id="bits-s10" role="tabpanel" hidden tabIndex={0} data-orientation="horizontal" aria-labelledby="bits-s5">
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
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="new-password" required id="formsnap-26" name="password" aria-required="true" {...({ enterkeyhint: "next" } as any)} />
                    <button type="button" className={"\x61bsolute \x74op-1/\x32 \x72ight-3 \x2dtranslate-y-1/\x32 \x74ransform \x74ext-gray-500"}>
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
                    <input className={"\x66lex \x68-10 \x77-full \x72ounded-md \x62order \x62order-input \x62g-background \x70x-3 \x70y-2 \x74ext-base \x72ing-offset-background \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x6dd:\x74ext-sm"} type="password" placeholder="••••••••" autoComplete="new-password" required id="formsnap-31" name="password_confirmation" aria-required="true" {...({ enterkeyhint: "done" } as any)} />
                  </div>
                  <div className={"\x74ext-sm \x66ont-medium \x74ext-destructive"} id="formsnap-35" aria-live="assertive" />
                </div>
                <div className={"\x73pace-y-2"}>
                  <div className={"\x66lex \x69tems-center \x73pace-x-2"}>
                    <button className={"peer \x62ox-content \x73ize-4 \x73hrink-0 \x72ounded-sm \x62order \x62order-primary \x72ing-offset-background \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed \x64isabled:\x6fpacity-50 \x64ata-[\x64isabled=\x74rue]:\x63ursor-not-allowed \x64ata-[\x64isabled=\x74rue]:\x6fpacity-50 \x64ata-[\x73tate=\x63hecked]:\x62g-primary \x64ata-[\x73tate=\x63hecked]:\x74ext-primary-foreground"} id="terms" role="checkbox" type="button" aria-checked="false" aria-required="false" aria-readonly="false" data-state="unchecked">
                      <div className={"\x66lex \x73ize-4 \x69tems-center \x6austify-center \x74ext-current"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide-icon lucide lucide-check \x73ize-3.\x35 \x74ext-transparent"}>
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                    </button>
                    <input type="checkbox" name="terms" aria-hidden="true" tabIndex={-1} style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", borderWidth: "0px", transform: "translateX(-100%)" } as CSSProperties} defaultValue="on" />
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
<button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 2) % 2); }} type="button" aria-label="Help" className={"help-button \x66ixed \x72ight-4 \x62ottom-4 \x7a-30 \x69nline-flex \x6din-h-11 \x69tems-center \x67ap-2 \x72ounded-full \x62order \x62g-background \x70x-4 \x70y-2 \x74ext-sm \x66ont-medium \x74ext-foreground \x73hadow-lg \x68over:\x62g-accent svelte-1n3oo9b"} style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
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
      <div style={{ display: "contents" }} data-site-import-carousel-root="0">{carouselContent2}</div>

    </>
  );
}
