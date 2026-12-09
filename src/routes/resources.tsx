import { Link, createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ArrowRight, ScanFace, Search } from "lucide-react";
import { z } from "zod";
import { Band, DARK_DOCUMENT, Page, PageHero, card, chip, chipOff, chipOn, container, field, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { ARTICLE_CATEGORIES, ARTICLE_IMAGE, articleCategoryLabel, filterArticles } from "@/lib/site-content";

const DEFAULTS = { q: "", category: "all" };
const resourceSearch = z.object({
  q: z.string().default(DEFAULTS.q).catch(DEFAULTS.q),
  category: z.string().default(DEFAULTS.category).catch(DEFAULTS.category),
});

export const Route = createFileRoute("/resources")({
  validateSearch: resourceSearch,
  search: { middlewares: [stripSearchParams(DEFAULTS)] },
  head: () => pageHead("Eyewear Resources — Affordables", "Expert guides, tips, and information to help you make informed decisions about your eyewear and eye health."),
  staticData: DARK_DOCUMENT,
  component: Resources,
});

function Resources() {
  const { q, category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const update = (patch: Partial<typeof DEFAULTS>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const articles = filterArticles(category, q);

  return (
    <Page>
      <PageHero kicker="Journal" title="Eyewear Resources" text="Expert guides, tips, and information to help you make informed decisions about your eyewear and eye health." />

      <section className={`${container} mt-10 md:mt-14`}>
        <div className={`${card} grid gap-5 p-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:p-8`}>
          <span className="grid size-12 place-items-center rounded-full bg-muted text-tint"><ScanFace className="size-6" aria-hidden /></span>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Virtual Try-On Now Available!</h2>
            <p className="mt-1 text-sm text-muted-foreground">Upload a photo and see how our frames look on your face before you buy.</p>
          </div>
          <Link to="/virtual-try-on" className={primaryButton}>Try Frames Now <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </section>

      <section className={`${container} mt-12 md:mt-16`}>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Categories">
            {[{ key: "all", label: "All" }, ...ARTICLE_CATEGORIES].map((item) => (
              <button key={item.key} type="button" aria-pressed={category === item.key} onClick={() => update({ category: item.key })} className={`${chip} ${category === item.key ? chipOn : chipOff}`}>{item.label}</button>
            ))}
          </div>
          <label className="relative block">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input type="text" value={q} onChange={(event) => update({ q: event.target.value })} placeholder="Search articles..." className={`${field} rounded-full bg-card pl-11`} />
          </label>
        </div>

        {articles.length === 0 ? (
          <p className={`${card} mt-8 p-8 text-center text-muted-foreground`}>No articles found.</p>
        ) : (
          <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <Link key={article.slug} to={article.to} className="group flex min-w-0 flex-col rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-muted">
                  <img src={ARTICLE_IMAGE.src} alt={article.title} width={ARTICLE_IMAGE.width} height={ARTICLE_IMAGE.height} loading={index < 3 ? "eager" : "lazy"} decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground backdrop-blur-sm">{articleCategoryLabel(article.category)}</span>
                </div>
                <div className="px-1 pt-4">
                  <div className="text-xs text-muted-foreground">{article.shortDate}</div>
                  <div className="mt-2 text-xl font-semibold tracking-tight text-foreground">{article.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{article.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Band title="Can't find what you're looking for?" text={<>Check our <Link to="/frequently-asked-questions" className="font-medium text-foreground underline underline-offset-4">FAQ section</Link> or contact our team.</>}>
        <Link to="/contact-us" className={ghostButton}>Contact Us</Link>
      </Band>
    </Page>
  );
}
