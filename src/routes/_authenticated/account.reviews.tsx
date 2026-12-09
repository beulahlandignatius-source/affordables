import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { ImageOff, MessageSquareText, Pencil, Trash2 } from "lucide-react";
import { EmptyState, okBox, panel, problemBox } from "@/components/site/account-kit";
import { DARK_DOCUMENT, field, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { supabase } from "@/integrations/supabase/client";
import { REVIEW_MAX, REVIEW_SCORES, SCORE_WORDS, formatWhen, reviewProblem, reviewableSlugs } from "@/lib/account";
import { ordersQuery, reviewsQuery, type MyReview } from "@/lib/account-data";
import { PRODUCTS, type Product } from "@/lib/catalog";

export const Route = createFileRoute("/_authenticated/account/reviews")({
  head: () => ({ meta: [...pageHead("My Reviews — Affordables", "Review the frames you bought from Affordables.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery).then(() => null),
  component: Reviews,
});

function Thumb({ product }: { product: Product }) {
  const image = product.cardImage ?? product.images[0];
  return (
    <Link to={product.to} aria-label={product.name} className="block size-20 shrink-0 overflow-hidden rounded-2xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      {image ? <img src={image.src} alt="" width={160} height={160} loading="lazy" decoding="async" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-muted-foreground"><ImageOff className="size-5" aria-hidden /></span>}
    </Link>
  );
}

/** Score from 1 to 5 as numbered buttons (no star icons on this site), plus an optional comment. */
function ReviewForm({ product, review, onDone }: { product: Product; review?: MyReview; onDone: () => void }) {
  const queryClient = useQueryClient();
  const [rating, setRating] = useState<number | undefined>(review?.rating);
  const [body, setBody] = useState(review?.body ?? "");
  const [problem, setProblem] = useState<string>();
  const save = useMutation({
    mutationFn: async (input: { rating: number; body: string }) => {
      const { error } = await supabase.from("product_reviews").upsert({ product_key: product.slug, rating: input.rating, body: input.body, updated_at: new Date().toISOString() }, { onConflict: "user_id,product_key" });
      if (error) throw new Error("We could not save your review");
    },
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: reviewsQuery.queryKey }); onDone(); },
  });
  const submit = () => {
    const issue = reviewProblem(rating, body);
    setProblem(issue);
    if (issue === undefined && rating !== undefined) save.mutate({ rating, body: body.trim() });
  };
  const id = `review-${product.slug}`;
  return (
    <form onSubmit={(event) => { event.preventDefault(); submit(); }} className="anim-drop mt-4 grid gap-4 border-t border-border pt-4">
      <fieldset>
        <legend className="text-sm font-medium text-foreground">Your score</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {REVIEW_SCORES.map((score) => (
            <label key={score} className="cursor-pointer">
              <input type="radio" name={`${id}-score`} value={score} checked={rating === score} onChange={() => setRating(score)} className="peer sr-only" />
              <span className="grid h-12 min-w-14 justify-items-center content-center rounded-2xl border border-border px-2 text-center transition-colors peer-checked:border-gold peer-checked:bg-gold peer-checked:text-panel peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring hover:border-foreground/30">
                <span className="text-base font-bold leading-none tabular-nums">{score}</span>
                <span className="text-[10px] font-medium leading-tight">{SCORE_WORDS[score]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${id}-body`} className="text-sm font-medium text-foreground">Your comment <span className="font-normal text-muted-foreground">(optional)</span></label>
        <textarea id={`${id}-body`} value={body} onChange={(event) => setBody(event.target.value)} rows={4} maxLength={REVIEW_MAX} placeholder="How do they fit, look and feel?" className={`${field} mt-2 h-auto py-3 leading-relaxed`} />
      </div>
      {(problem ?? (save.isError ? "We could not save your review. Please try again." : undefined)) && <p role="alert" className={problemBox}>{problem ?? "We could not save your review. Please try again."}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={save.isPending} className={`${primaryButton} h-11 disabled:opacity-60`}>{save.isPending ? "Saving…" : review ? "Save changes" : "Save review"}</button>
        <button type="button" onClick={onDone} className={`${ghostButton} h-11 px-4`}>Cancel</button>
      </div>
    </form>
  );
}

function Reviews() {
  const queryClient = useQueryClient();
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const { data: reviews } = useSuspenseQuery(reviewsQuery);
  const [editing, setEditing] = useState<string>();
  const [saved, setSaved] = useState(false);
  const remove = useMutation({
    mutationFn: async (slug: string) => {
      const { error } = await supabase.from("product_reviews").delete().eq("product_key", slug);
      if (error) throw new Error("We could not remove your review");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: reviewsQuery.queryKey }),
  });
  const find = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
  const written = reviews.flatMap((review) => { const product = find(review.slug); return product ? [{ review, product }] : []; });
  const waiting = reviewableSlugs(orders).filter((slug) => !reviews.some((review) => review.slug === slug)).flatMap((slug) => { const product = find(slug); return product ? [product] : []; });
  const done = () => { setEditing(undefined); setSaved(true); };

  if (written.length === 0 && waiting.length === 0) {
    return <EmptyState icon={<MessageSquareText className="size-5" aria-hidden />} title="Nothing to review yet" text="Once an order is delivered, the frames in it appear here for you to review."><Link to="/account/orders" className={`${primaryButton} h-11`}>See my orders</Link></EmptyState>;
  }
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <p className={okBox}>Your reviews are saved to your account. They are not shown on the public shop pages yet.</p>
      {saved && <p role="status" className="sr-only">Review saved</p>}
      {remove.isError && <p role="alert" className={problemBox}>We could not remove your review. Please try again.</p>}

      {waiting.length > 0 && (
        <section aria-labelledby="waiting-title">
          <h2 id="waiting-title" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">Waiting for your review</h2>
          <ul className="mt-4 grid gap-4">
            {waiting.map((product) => (
              <li key={product.slug} className={panel}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                  <Thumb product={product} />
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-sm font-semibold text-foreground">{product.name}</h3>
                    <p className="text-xs text-muted-foreground">{product.category} · Delivered</p>
                  </div>
                  {editing !== product.slug && <button type="button" onClick={() => { setSaved(false); setEditing(product.slug); }} className={`${primaryButton} col-span-2 h-11 sm:col-span-1`}><Pencil className="size-4" aria-hidden /> Write a review</button>}
                </div>
                {editing === product.slug && <ReviewForm product={product} onDone={done} />}
              </li>
            ))}
          </ul>
        </section>
      )}

      {written.length > 0 && (
        <section aria-labelledby="written-title">
          <h2 id="written-title" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">Reviews you wrote</h2>
          <ul className="mt-4 grid gap-4">
            {written.map(({ review, product }) => (
              <li key={product.slug} className={panel}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                  <Thumb product={product} />
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-sm font-semibold text-foreground">{product.name}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold tabular-nums text-panel">{review.rating} out of 5</span>
                      <span className="font-medium text-foreground">{SCORE_WORDS[review.rating]}</span>
                      <span>{formatWhen(review.updatedAt)}</span>
                    </p>
                    {review.body && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground">{review.body}</p>}
                    {editing !== product.slug && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button type="button" onClick={() => { setSaved(false); setEditing(product.slug); }} className={`${ghostButton} h-10 px-4`}><Pencil className="size-4" aria-hidden /> Edit</button>
                        <button type="button" disabled={remove.isPending} onClick={() => remove.mutate(product.slug)} aria-label={`Delete your review of ${product.name}`} className={`${ghostButton} h-10 px-4 disabled:opacity-60`}><Trash2 className="size-4" aria-hidden /> Delete</button>
                      </div>
                    )}
                  </div>
                </div>
                {editing === product.slug && <ReviewForm product={product} review={review} onDone={done} />}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
