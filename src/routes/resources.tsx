import type { CSSProperties } from "react";
import { Link, createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, MessageCircle, ScanFace, Search } from "lucide-react";
import { z } from "zod";
import portraitQuavo from "@/assets/brand/portrait-quavo.webp.asset.json";
import { Accent, Kicker, Pin, SectionIntro, SocialCards, displayTitle } from "@/components/site/editorial";
import { Reveal } from "@/components/site/motion";
import { Band, DARK_DOCUMENT, Page, card, chip, chipOff, chipOn, container, field, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { ARTICLES, ARTICLE_CATEGORIES, GUIDES, WHATSAPP, articleCategoryLabel, filterArticles, type Article } from "@/lib/site-content";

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

const FEATURED = ARTICLES[0];
const EYEWEAR_GUIDES = GUIDES.filter((guide) => guide.group === "Eyewear");
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <Reveal delay={(index % 3) * 80} className="flex">
      <Link to={article.to} className={`group flex w-full min-w-0 flex-col rounded-[1.75rem] ${focus}`}>
        <span className="relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-muted">
          <img src={article.image} alt={article.imageAlt} width={720} height={900} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
          <span className="glass-chip absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">{articleCategoryLabel(article.category)}</span>
          <span className="glass-chip absolute bottom-4 right-4 grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none"><ArrowUpRight className="size-4" aria-hidden /></span>
        </span>
        <span className="px-1 pt-4">
          <span className="flex items-center gap-2 text-xs text-muted-foreground"><span>{article.shortDate}</span><span aria-hidden>·</span><span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden /> {article.minutes} min read</span></span>
          <span className="mt-2 block text-xl font-semibold leading-snug tracking-tight text-foreground">{article.title}</span>
          <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{article.summary}</span>
        </span>
      </Link>
    </Reveal>
  );
}

function Resources() {
  const { q, category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const update = (patch: Partial<typeof DEFAULTS>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const browsing = q === DEFAULTS.q && category === DEFAULTS.category;
  const articles = filterArticles(category, q).filter((article) => !browsing || article !== FEATURED);

  return (
    <Page>
      {/* Opening */}
      <section className={container}>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card px-5 py-12 text-center md:px-10 md:py-20">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-10 size-[24rem] rounded-full bg-tint/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 size-[22rem] rounded-full bg-gold/10 blur-3xl" />
          <div className="relative">
            <Kicker className="anim-rise">The Affordables journal</Kicker>
            <h1 style={{ "--i": 1 } as CSSProperties} className={`${displayTitle} anim-rise mx-auto mt-4 max-w-3xl`}>Eyewear Resources for <Accent>clearer</Accent> choices.</h1>
            <p style={{ "--i": 2 } as CSSProperties} className="anim-rise mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Expert guides, tips, and information to help you make informed decisions about your eyewear and eye health.</p>
            <label style={{ "--i": 3 } as CSSProperties} className="anim-rise relative mx-auto mt-8 block max-w-xl">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input type="text" value={q} onChange={(event) => update({ q: event.target.value })} placeholder="Search articles..." className={`${field} h-14 rounded-full pl-13 text-base`} />
            </label>
            <div style={{ "--i": 4 } as CSSProperties} className="anim-rise -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:px-0" role="group" aria-label="Categories">
              {[{ key: "all", label: "All" }, ...ARTICLE_CATEGORIES].map((item) => (
                <button key={item.key} type="button" aria-pressed={category === item.key} onClick={() => update({ category: item.key })} className={`${chip} ${category === item.key ? chipOn : chipOff}`}>{item.label}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured article */}
      {browsing && FEATURED && (
        <section aria-label="Featured article" className={`${container} mt-12 md:mt-16`}>
          <Reveal>
            <Link to={FEATURED.to} className={`group grid overflow-hidden rounded-[2.5rem] border border-border bg-card md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] ${focus}`}>
              <span className="relative block overflow-hidden bg-muted">
                <img src={FEATURED.image} alt={FEATURED.imageAlt} width={722} height={720} fetchPriority="high" decoding="async" className="aspect-[4/3] size-full object-cover object-top transition-transform duration-[1100ms] ease-out group-hover:scale-105 motion-reduce:transition-none md:aspect-auto md:min-h-[26rem]" />
                <Pin index={0} className="left-[8%] top-[12%]">Blue-light filtering</Pin>
                <Pin index={1} className="bottom-[14%] right-[8%]">20-20-20 habit</Pin>
              </span>
              <span className="flex min-w-0 flex-col justify-center p-7 md:p-12">
                <Kicker>Featured · {articleCategoryLabel(FEATURED.category)}</Kicker>
                <span className="mt-4 block text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-4xl">{FEATURED.title}</span>
                <span className="mt-4 block max-w-md text-base leading-relaxed text-muted-foreground">{FEATURED.summary}</span>
                <span className="mt-8 inline-flex items-center gap-4 text-sm">
                  <span className={`${primaryButton} pointer-events-none`}>Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden /></span>
                  <span className="text-muted-foreground">{FEATURED.minutes} min read</span>
                </span>
              </span>
            </Link>
          </Reveal>
        </section>
      )}

      {/* Articles */}
      <section aria-labelledby="articles-title" className={`${container} mt-20 md:mt-28`}>
        {browsing ? <SectionIntro id="articles-title" kicker="Articles" title={<>Read before <Accent>you buy.</Accent></>} /> : <h2 id="articles-title" className="text-2xl font-semibold tracking-tight text-foreground">{articles.length} {articles.length === 1 ? "article" : "articles"}</h2>}
        {articles.length === 0 ? (
          <p className={`${card} mt-8 p-8 text-center text-muted-foreground`}>No articles found.</p>
        ) : (
          <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => <ArticleCard key={article.slug} article={article} index={index} />)}
            {browsing && (
              <Reveal delay={80} className="flex sm:max-lg:col-span-1 lg:col-span-2">
                <div className="flex w-full flex-col justify-between rounded-[1.75rem] bg-panel p-7 text-panel-foreground md:p-10">
                  <MessageCircle className="size-8" aria-hidden />
                  <div className="mt-10">
                    <p className="max-w-md text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Have a question we haven&rsquo;t answered?</p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-panel-foreground/70">Send it to us on WhatsApp, {WHATSAPP.number}. A photo of your prescription or your current frame helps.</p>
                    <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-panel-foreground px-5 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5">Chat with us <ArrowUpRight className="size-4" aria-hidden /></a>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        )}
      </section>

      {/* Guides */}
      <section aria-labelledby="guides-title" className={`${container} mt-24 md:mt-32`}>
        <SectionIntro id="guides-title" kicker="Step-by-step guides" title={<>From question to answer <Accent>in a few steps.</Accent></>} text="Short, practical guides for the moments you need to get something exactly right." />
        <ol className="mt-10 grid gap-x-10 border-t border-border md:grid-cols-2">
          {EYEWEAR_GUIDES.map((guide, index) => (
            <li key={guide.slug} className="min-w-0 border-b border-border">
              <Reveal delay={(index % 2) * 80}>
                <Link to={guide.to} className={`group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 py-6 ${focus}`}>
                  <span className="text-sm font-semibold tabular-nums text-tint">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">{guide.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{guide.summary}</span>
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-[background-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none"><ArrowUpRight className="size-4" aria-hidden /></span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center"><Link to="/guides" className={ghostButton}>All guides <ArrowRight className="size-4" aria-hidden /></Link></div>
      </section>

      {/* Try-on */}
      <section className={`${container} mt-24 md:mt-32`}>
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-panel text-panel-foreground">
          <img src={portraitQuavo.url} alt="" width={722} height={720} loading="lazy" decoding="async" className="scroll-settle absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover object-top [mask-image:linear-gradient(to_right,transparent,black_45%)] md:block" />
          <div className="relative max-w-xl p-8 md:p-14">
            <span className="grid size-12 place-items-center rounded-full bg-panel-foreground/10"><ScanFace className="size-6" aria-hidden /></span>
            <h2 className="mt-6 text-balance text-3xl font-semibold leading-[1.08] tracking-tight md:text-4xl">Virtual Try-On Now Available!</h2>
            <p className="mt-3 text-base leading-relaxed text-panel-foreground/70">Upload a photo and see how our frames look on your face before you buy.</p>
            <Link to="/virtual-try-on" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-panel-foreground px-6 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5">Try Frames Now <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </Reveal>
      </section>

      <SocialCards title={<>New advice lands <Accent>on our pages first.</Accent></>} text="Short tips, new frames and answers to the questions customers ask us most." />

      <Band title="Can't find what you're looking for?" text={<>Check our <Link to="/frequently-asked-questions" className="font-medium text-foreground underline underline-offset-4">FAQ section</Link> or contact our team.</>}>
        <Link to="/contact-us" className={ghostButton}>Contact Us</Link>
      </Band>
    </Page>
  );
}
