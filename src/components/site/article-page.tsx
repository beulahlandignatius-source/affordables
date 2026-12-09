import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, Clock, Link2, MessageCircle } from "lucide-react";
import { Accent, Kicker } from "@/components/site/editorial";
import { Reveal } from "@/components/site/motion";
import { Crumbs, Page, container, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { WHATSAPP, articleCategoryLabel, getArticle, relatedArticles, ARTICLES } from "@/lib/site-content";

/* Article text is the shop's own static content, saved as HTML in src/content/articles. */
const BODIES = import.meta.glob<string>("../../content/articles/*.html", { query: "?raw", import: "default", eager: true });
const body = (slug: string) => BODIES[`../../content/articles/${slug}.html`] ?? "";

export function articleHead(slug: string) {
  const article = getArticle(slug);
  return pageHead(`${article.title} — Affordables Resources`, article.summary);
}

/** One resource article; every article route renders this with its slug. */
export function ArticlePage({ slug }: { slug: string }) {
  const article = getArticle(slug);
  const same = relatedArticles(article);
  const more = [...same, ...ARTICLES.filter((other) => other.slug !== article.slug && !same.includes(other))].slice(0, 3);
  const [copied, setCopied] = useState(false);
  const share = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${article.title} ${window.location.href}`)}`, "_blank", "noopener");
  const copy = () => {
    void navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
  };
  return (
    <Page>
      <article className={container}>
        <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16">
          <div className="anim-rise min-w-0">
            <Link to="/resources" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" aria-hidden /> Back to Resources</Link>
            <Crumbs items={[{ label: "Home", to: "/" }, { label: "Resources", to: "/resources" }, { label: article.title }]} />
            <Link to="/resources" search={{ category: article.category }} className="inline-flex rounded-full border border-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-tint hover:bg-muted">{articleCategoryLabel(article.category)}</Link>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.04] tracking-tighter text-foreground sm:text-5xl lg:text-6xl">{article.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{article.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden /> {article.date}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {article.minutes} min read</span>
              <span>By the Affordables team</span>
            </div>
            {article.tags.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {article.tags.map((tag) => <li key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">{tag}</li>)}
              </ul>
            )}
          </div>
          <div style={{ "--i": 2 } as React.CSSProperties} className="anim-rise relative mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] bg-muted lg:max-w-none">
            <img src={article.image} alt={article.imageAlt} width={720} height={900} fetchPriority="high" decoding="async" className="anim-kenburns aspect-[4/5] w-full object-cover" />
          </div>
        </header>

        <div className="mt-14 grid gap-12 border-t border-border pt-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <div className="site-prose min-w-0 max-w-2xl text-lg" dangerouslySetInnerHTML={{ __html: body(slug) }} />
          <aside className="min-w-0">
            <div className="grid gap-4 lg:sticky lg:top-36">
              <div className="rounded-[1.75rem] border border-border bg-card p-6">
                <p className="text-sm font-semibold text-foreground">Share this article</p>
                <div className="mt-4 grid gap-2">
                  <button type="button" onClick={share} className={`${ghostButton} h-11 justify-start`}><MessageCircle className="size-4" aria-hidden /> WhatsApp</button>
                  <button type="button" onClick={copy} className={`${ghostButton} h-11 justify-start`}>{copied ? <Check className="anim-pop size-4" aria-hidden /> : <Link2 className="size-4" aria-hidden />} {copied ? "Link copied" : "Copy Link"}</button>
                </div>
              </div>
              <div className="rounded-[1.75rem] bg-panel p-6 text-panel-foreground">
                <p className="text-lg font-semibold leading-snug tracking-tight">Still deciding? Ask us.</p>
                <p className="mt-2 text-sm leading-relaxed text-panel-foreground/70">Send your question or prescription on WhatsApp, {WHATSAPP.number}.</p>
                <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-panel-foreground px-5 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5">Chat with us <ArrowUpRight className="size-4" aria-hidden /></a>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section aria-labelledby="more-title" className={`${container} mt-24 md:mt-32`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><Kicker>Keep reading</Kicker><h2 id="more-title" className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Related <Accent>Articles</Accent></h2></div>
          <Link to="/resources" className={primaryButton}>All articles</Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((other, index) => (
            <Reveal key={other.slug} delay={index * 70} className="flex">
              <Link to={other.to} className="group flex w-full min-w-0 flex-col rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-muted">
                  <img src={other.image} alt={other.imageAlt} width={720} height={540} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                </span>
                <span className="mt-4 block px-1 text-xs text-muted-foreground">{articleCategoryLabel(other.category)} · {other.minutes} min</span>
                <span className="mt-1 block px-1 text-xl font-semibold leading-snug tracking-tight text-foreground">{other.title}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </Page>
  );
}
