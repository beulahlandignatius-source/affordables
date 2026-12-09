import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Flag, PenLine, Search, ThumbsDown, ThumbsUp } from "lucide-react";
import { DARK_DOCUMENT, Page, PageHero, PreviewNote, card, container, field, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { SITE_REVIEWS } from "@/lib/site-content";

export const Route = createFileRoute("/reviews")({
  head: () => pageHead("Customer Reviews — Affordables", "Read what customers say about ordering eyewear from AffordablesGH."),
  staticData: DARK_DOCUMENT,
  component: Reviews,
});

const SORTS = ["Newest First", "Highest Rated", "Most Helpful"];
const AVERAGE = SITE_REVIEWS.reduce((sum, review) => sum + review.rating, 0) / SITE_REVIEWS.length;
const starLabel = (stars: number) => `${stars} of 5`;

/** A rating as a plain number out of five. */
function Rating({ rating, className = "text-xs" }: { rating: number; className?: string }) {
  return (
    <span role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`} className={`inline-flex items-baseline gap-1 rounded-full bg-gold/15 px-2.5 py-0.5 font-bold tabular-nums text-gold ${className}`}>
      {rating.toFixed(1)}<span className="font-medium text-gold/70">/ 5</span>
    </span>
  );
}

function Reviews() {
  const [stars, setStars] = useState<number | null>(null);
  const [sort, setSort] = useState(SORTS[0] ?? "");
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [vote, setVote] = useState<Record<string, "up" | "down">>({});
  const [note, setNote] = useState<string | null>(null);

  const onSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuery(draft.trim().toLowerCase());
  };
  const reviews = [...SITE_REVIEWS]
    .filter((review) => (stars === null || review.rating === stars) && (query === "" || `${review.title} ${review.text}`.toLowerCase().includes(query)))
    .sort((a, b) => (sort === "Highest Rated" ? b.rating - a.rating : sort === "Most Helpful" ? b.helpful - a.helpful : 0));

  return (
    <Page>
      <PageHero kicker="Community" title="Customer Reviews">
        <button type="button" onClick={() => setNote("This is a design preview, so reviews can't be submitted yet.")} className={primaryButton}><PenLine className="size-4" aria-hidden /> Write a Review</button>
      </PageHero>

      <div className={`${container} mt-12 grid gap-8 md:mt-16 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12`}>
        <aside className="min-w-0">
          <div className={`${card} p-6 md:p-8 lg:sticky lg:top-32`}>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
              <p className="text-6xl font-semibold tracking-tighter text-foreground">{AVERAGE.toFixed(1)}</p>
              <div className="min-w-0">
                <Rating rating={AVERAGE} className="text-sm" />
                <p className="mt-1 text-sm text-muted-foreground">{SITE_REVIEWS.length} {SITE_REVIEWS.length === 1 ? "review" : "reviews"}</p>
              </div>
            </div>
            <h4 className="mt-8 text-sm font-semibold text-foreground">Rating Distribution</h4>
            <ul className="mt-3 grid gap-1">
              {[5, 4, 3, 2, 1].map((value) => {
                const count = SITE_REVIEWS.filter((review) => review.rating === value).length;
                const percent = Math.round((count / SITE_REVIEWS.length) * 100);
                return (
                  <li key={value}>
                    <button type="button" aria-pressed={stars === value} onClick={() => setStars(stars === value ? null : value)} className={`grid w-full grid-cols-[3.75rem_minmax(0,1fr)_4.5rem] items-center gap-3 rounded-xl px-2 py-2 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring ${stars === value ? "bg-muted" : ""}`}>
                      <span className="text-muted-foreground">{starLabel(value)}</span>
                      <span aria-hidden className="h-1.5 overflow-hidden rounded-full bg-muted-foreground/20"><span className="block h-full rounded-full bg-gold" style={{ width: `${percent}%` }} /></span>
                      <span className="text-right tabular-nums text-foreground">{count} <span className="text-muted-foreground">({percent}%)</span></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <form onSubmit={onSearch} role="search" className="relative min-w-0">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input type="search" value={draft} onChange={(event) => setDraft(event.target.value)} aria-label="Search reviews" placeholder="Search reviews..." className={`${field} rounded-full bg-card pl-11 pr-24`} />
              <button type="submit" className="absolute right-1.5 top-1.5 inline-flex h-9 items-center rounded-full bg-muted px-4 text-sm font-medium text-foreground hover:bg-accent">Search</button>
            </form>
            <label className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 text-sm text-muted-foreground">
              Sort by:
              <select value={sort} onChange={(event) => setSort(event.target.value)} className={`${field} rounded-full bg-card sm:w-44`}>
                {SORTS.map((name) => <option key={name}>{name}</option>)}
              </select>
            </label>
          </div>
          {note && <div className="mt-4"><PreviewNote>{note}</PreviewNote></div>}

          <div className="mt-6 grid gap-4">
            {reviews.length === 0 && <p className={`${card} p-8 text-center text-muted-foreground`}>No reviews found.</p>}
            {reviews.map((review) => {
              const mine = vote[review.title];
              const pick = (value: "up" | "down") => setVote((prev) => { const { [review.title]: current, ...rest } = prev; return current === value ? rest : { ...rest, [review.title]: value }; });
              return (
                <article key={review.title} className={`${card} p-6 md:p-8`}>
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                    <div className="min-w-0">
                      <Rating rating={review.rating} />
                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">{review.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{review.author}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-foreground/90">{review.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
                    <span>Was this review helpful?</span>
                    <button type="button" aria-label="Helpful" aria-pressed={mine === "up"} onClick={() => pick("up")} className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 hover:bg-muted ${mine === "up" ? "bg-muted text-foreground" : ""}`}><ThumbsUp className="size-4" aria-hidden /> {review.helpful + (mine === "up" ? 1 : 0)}</button>
                    <button type="button" aria-label="Not helpful" aria-pressed={mine === "down"} onClick={() => pick("down")} className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 hover:bg-muted ${mine === "down" ? "bg-muted text-foreground" : ""}`}><ThumbsDown className="size-4" aria-hidden /> {review.unhelpful + (mine === "down" ? 1 : 0)}</button>
                    <button type="button" onClick={() => setNote("This is a design preview, so reports aren't sent yet.")} className={`${ghostButton} ml-auto h-9 px-3 font-medium text-muted-foreground`}><Flag className="size-4" aria-hidden /> Report</button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </Page>
  );
}
