import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { DARK_DOCUMENT, Page, PageHero, card, container, field, pageHead, sectionTitle } from "@/components/site/page-kit";
import { GUIDES } from "@/lib/site-content";

export const Route = createFileRoute("/guides")({
  head: () => pageHead("Guides — Affordables", "Step-by-step help for using your AffordablesGH account and shop e-mail."),
  staticData: DARK_DOCUMENT,
  component: Guides,
});

function Guides() {
  const [text, setText] = useState("");
  const needle = text.trim().toLowerCase();
  const guides = GUIDES.filter((guide) => `${guide.title} ${guide.summary}`.toLowerCase().includes(needle));
  return (
    <Page>
      <PageHero kicker="Help centre" title="Guides" text="Step-by-step help, shown according to your account. You only see the guides you may open.">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search the guides</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder="Search the guides" className={`${field} h-14 rounded-full bg-card pl-13 text-base`} />
        </label>
      </PageHero>
      <section className={`${container} mt-12 md:mt-16`}>
        <h2 className={sectionTitle}>For everyone</h2>
        {guides.length === 0 && <p className={`${card} mt-6 p-8 text-center text-muted-foreground`}>No guides found.</p>}
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug} className="min-w-0">
              <Link to={guide.to} className={`${card} group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] gap-5 p-6 transition-colors hover:border-tint/50 md:p-8`}>
                <span className="grid size-12 place-items-center rounded-full bg-muted text-tint"><BookOpen className="size-5" aria-hidden /></span>
                <span className="min-w-0">
                  <span className="block text-xl font-semibold tracking-tight text-foreground">{guide.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{guide.summary}</span>
                </span>
                <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:rotate-45 group-hover:text-foreground" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
