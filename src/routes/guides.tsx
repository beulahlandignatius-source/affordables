import { useState, type CSSProperties } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { DARK_DOCUMENT, Page, PageHero, card, container, field, pageHead, sectionTitle } from "@/components/site/page-kit";
import { GUIDES, GUIDE_GROUPS } from "@/lib/site-content";
import { Reveal } from "@/components/site/motion";

export const Route = createFileRoute("/guides")({
  head: () => pageHead("Guides — Affordables", "Step-by-step eyewear guides: reading your prescription, measuring your PD, frame sizes, lenses, ordering, care and your account."),
  staticData: DARK_DOCUMENT,
  component: Guides,
});

/** The three pictures beside the page title. */
const COVERS = [GUIDES[0], GUIDES[5], GUIDES[1]].filter((guide) => guide !== undefined);

function Guides() {
  const [text, setText] = useState("");
  const needle = text.trim().toLowerCase();
  const guides = GUIDES.filter((guide) => `${guide.title} ${guide.summary}`.toLowerCase().includes(needle));
  return (
    <Page>
      <PageHero
        kicker="Help centre"
        title="Guides"
        text="Step-by-step help with your prescription, your frame size, your lenses, your order and your account."
        aside={
          <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-3">
            {COVERS.map((guide, index) => (
              <Link key={guide.slug} to={guide.to} style={{ "--i": index } as CSSProperties} className={`anim-rise group relative block overflow-hidden rounded-[1.75rem] bg-muted ${index === 0 ? "row-span-2 aspect-[4/5]" : ""}`}>
                <img src={guide.image} alt={guide.alt} width={1200} height={900} {...(index === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                <span className="glass-chip absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full px-3 py-1.5 text-xs font-semibold">{guide.title}</span>
              </Link>
            ))}
          </div>
        }
      >
        <label className="relative block max-w-xl">
          <span className="sr-only">Search the guides</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder="Search the guides" className={`${field} h-14 rounded-full bg-card pl-13 text-base`} />
        </label>
      </PageHero>
      {guides.length === 0 && <section className={`${container} mt-12`}><p className={`${card} p-8 text-center text-muted-foreground`}>No guides found.</p></section>}
      {GUIDE_GROUPS.map((group) => {
        const list = guides.filter((guide) => guide.group === group);
        if (list.length === 0) return null;
        return (
          <section key={group} className={`${container} mt-12 md:mt-16`}>
            <h2 className={sectionTitle}>{group}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((guide, index) => (
                <li key={guide.slug} className="min-w-0">
                  <Reveal delay={(index % 3) * 70} className="h-full">
                    <Link to={guide.to} className={`${card} group flex h-full flex-col overflow-hidden transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-tint/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none`}>
                      <span className="relative block aspect-[4/3] overflow-hidden bg-muted">
                        <img src={guide.image} alt={guide.alt} width={1200} height={900} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                      </span>
                      <span className="flex flex-1 flex-col p-6">
                        <span className="text-xl font-semibold tracking-tight text-foreground">{guide.title}</span>
                        <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{guide.summary}</span>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-tint">Read guide <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden /></span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Page>
  );
}
