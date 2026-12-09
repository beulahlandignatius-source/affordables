import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { SiteLink } from "@/lib/site-nav";

/* Shared building blocks for the redesigned supporting pages. Colours come from the `.site-shell` scope. */

export const container = "mx-auto w-full max-w-6xl min-[1700px]:max-w-7xl px-5 md:px-8";
export const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.22em] text-tint";
export const sectionTitle = "text-2xl font-semibold tracking-tight text-foreground md:text-3xl";
export const card = "rounded-[1.75rem] border border-border bg-card";
export const primaryButton = "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";
export const ghostButton = "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const field = "h-12 w-full min-w-0 rounded-2xl border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const label = "mb-2 block text-sm font-medium text-foreground";
export const chip = "inline-flex h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const chipOn = "border-primary bg-primary text-primary-foreground";
export const chipOff = "border-border text-muted-foreground hover:bg-muted hover:text-foreground";

/** Route `staticData` that keeps the original dark colours on the document. */
export const DARK_DOCUMENT = { importedDocument: { html: { className: "dark", lang: "en", style: { colorScheme: "dark" } as CSSProperties } } };

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}

export function Page({ children }: { children: ReactNode }) {
  return <main className="site-shell min-h-[70vh] bg-background pb-24 pt-28 text-foreground md:pb-32 md:pt-36">{children}</main>;
}

export type Crumb = { label: string; to?: SiteLink["to"] };

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
      {items.map((item, index) => (
        <span key={item.label} className="inline-flex min-w-0 items-center gap-1.5">
          {index > 0 && <ChevronRight className="size-3 shrink-0" aria-hidden />}
          {item.to ? <Link to={item.to} className="hover:text-foreground">{item.label}</Link> : <span className="truncate text-foreground">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({ kicker, title, text, crumbs, children, aside }: { kicker: string; title: string; text?: ReactNode; crumbs?: Crumb[]; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className={`${container} grid gap-10 ${aside ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end" : ""}`}>
      <div className="min-w-0 duration-700 animate-in fade-in slide-in-from-bottom-3 motion-reduce:animate-none">
        {crumbs && <Crumbs items={crumbs} />}
        <p className={eyebrow}>{kicker}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-tighter text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{text}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
      {aside && <div className="min-w-0">{aside}</div>}
    </header>
  );
}

/** Closing call-to-action panel. */
export function Band({ title, text, children }: { title: string; text?: ReactNode; children: ReactNode }) {
  return (
    <section className={`${container} mt-20 md:mt-28`}>
      <div className={`${card} grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-10`}>
        <div className="min-w-0">
          <h2 className={sectionTitle}>{title}</h2>
          {text && <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}

/** Demo-only confirmation shown after a prototype form is submitted. */
export function PreviewNote({ children }: { children: ReactNode }) {
  return <p role="status" className="rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-foreground">{children}</p>;
}

export type DocSection = { id: string; title: string; content: ReactNode };

/** Policy-style page: sticky "On this page" list beside the long text. */
export function DocPage({ kicker, title, text, sections, footer }: { kicker: string; title: string; text?: ReactNode; sections: DocSection[]; footer?: ReactNode }) {
  return (
    <Page>
      <PageHero kicker={kicker} title={title} text={text} />
      <div className={`${container} mt-12 grid gap-10 md:mt-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16`}>
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-32">
            <p className={eyebrow}>On this page</p>
            <ul className="mt-4 grid gap-1 border-l border-border">
              {sections.map((section) => (
                <li key={section.id}><a href={`#${section.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-tint hover:text-foreground">{section.title}</a></li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="min-w-0 max-w-3xl">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-border py-8 first:border-t-0 first:pt-0 md:py-10">
              <div className="grid gap-4 md:grid-cols-[3rem_minmax(0,1fr)]">
                <span aria-hidden className="text-sm font-semibold tabular-nums text-tint">{String(index + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h2 className={sectionTitle}>{section.title}</h2>
                  <div className="site-prose mt-4">{section.content}</div>
                </div>
              </div>
            </section>
          ))}
          {footer}
        </div>
      </div>
    </Page>
  );
}

/** The source site answers these paths with its own "not found" page. */
export function MissingPage({ path }: { path: string }) {
  return (
    <Page>
      <section className={`${container} grid place-items-center py-10 text-center md:py-20`}>
        <p className="text-[7rem] font-semibold leading-none tracking-tighter text-tint/40 md:text-[11rem]">404</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">Not found: {path}</h1>
        <p className="mt-3 max-w-md text-base text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className={`${primaryButton} mt-8`}>Back to Home <ArrowRight className="size-4" aria-hidden /></Link>
      </section>
    </Page>
  );
}
