import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Link2, MessageCircle } from "lucide-react";
import { Crumbs, Page, card, container, ghostButton, pageHead, sectionTitle } from "@/components/site/page-kit";
import { ARTICLE_IMAGE, articleCategoryLabel, getArticle, relatedArticles } from "@/lib/site-content";

export function articleHead(slug: string) {
  const article = getArticle(slug);
  return pageHead(`${article.title} — Affordables Resources`, article.summary);
}

/** One resource article; every article route renders this with its slug. */
export function ArticlePage({ slug }: { slug: string }) {
  const article = getArticle(slug);
  const related = relatedArticles(article);
  const [copied, setCopied] = useState(false);
  const share = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${article.title} ${window.location.href}`)}`, "_blank", "noopener");
  const copy = () => {
    void navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
  };
  return (
    <Page>
      <article className={`${container} max-w-4xl`}>
        <Link to="/resources" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" aria-hidden /> Back to Resources</Link>
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Resources", to: "/resources" }, { label: article.title }]} />
        <Link to="/resources" search={{ category: article.category }} className="inline-flex rounded-full border border-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-tint hover:bg-muted">{articleCategoryLabel(article.category)}</Link>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-tighter text-foreground sm:text-5xl lg:text-6xl">{article.title}</h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden /> {article.date}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> 1 min read</span>
          <span>By Affordables Test Team</span>
        </div>
        {article.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {article.tags.map((tag) => <li key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">{tag}</li>)}
          </ul>
        )}
        <div className="mt-10 overflow-hidden rounded-[2rem] bg-muted">
          <img src={ARTICLE_IMAGE.src} alt={article.title} width={ARTICLE_IMAGE.width} height={ARTICLE_IMAGE.height} fetchPriority="high" decoding="async" className="aspect-[3/1] w-full object-cover" />
        </div>
        <div className="site-prose mx-auto mt-12 max-w-2xl text-lg">
          <h2>{article.title}</h2>
          <p>{article.text}</p>
          {article.points.length > 0 && <ul>{article.points.map((point) => <li key={point}>{point}</li>)}</ul>}
        </div>
        <div className="mx-auto mt-12 flex max-w-2xl flex-wrap gap-3 border-t border-border pt-8">
          <button type="button" onClick={share} className={ghostButton}><MessageCircle className="size-4" aria-hidden /> WhatsApp</button>
          <button type="button" onClick={copy} className={ghostButton}>{copied ? <Check className="size-4" aria-hidden /> : <Link2 className="size-4" aria-hidden />} Copy Link</button>
        </div>
      </article>
      {related.length > 0 && (
        <section className={`${container} mt-20 max-w-4xl md:mt-28`}>
          <h2 className={sectionTitle}>Related Articles</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {related.map((other) => (
              <div key={other.slug} className={`${card} flex flex-col p-6`}>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{other.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{other.summary}</p>
                <Link to={other.to} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 hover:underline">Read Article <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </Page>
  );
}
