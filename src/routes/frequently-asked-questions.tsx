import { useState } from "react";
import { Link, createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
import { z } from "zod";
import { Band, DARK_DOCUMENT, Page, PageHero, card, chip, chipOff, chipOn, container, field, ghostButton, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";
import { FAQ_CATEGORIES, FAQS, filterFaqs, getArticle } from "@/lib/site-content";

const DEFAULTS = { q: "", category: "all" };
const faqSearch = z.object({
  q: z.string().default(DEFAULTS.q).catch(DEFAULTS.q),
  category: z.string().default(DEFAULTS.category).catch(DEFAULTS.category),
});

export const Route = createFileRoute("/frequently-asked-questions")({
  validateSearch: faqSearch,
  search: { middlewares: [stripSearchParams(DEFAULTS)] },
  head: () => pageHead("Frequently Asked Questions — Affordables", "Find quick answers to common questions about our products, services, and eyecare."),
  staticData: DARK_DOCUMENT,
  component: FaqPage,
});

const RELATED = [...new Set(FAQS.map((faq) => faq.article))].map(getArticle);

function FaqPage() {
  const { q, category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<string | null>(null);
  const update = (patch: Partial<typeof DEFAULTS>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const faqs = filterFaqs(category, q);

  return (
    <Page>
      <PageHero kicker="Help centre" title="Frequently Asked Questions" text="Find quick answers to common questions about our products, services, and eyecare.">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search for answers</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input type="text" value={q} onChange={(event) => update({ q: event.target.value })} placeholder="Search for answers..." className={`${field} h-14 rounded-full bg-card pl-13 text-base`} />
        </label>
      </PageHero>

      <section className={`${container} mt-12 md:mt-16`}>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Topics">
          {["all", ...FAQ_CATEGORIES].map((name) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => update({ category: name })} className={`${chip} ${category === name ? chipOn : chipOff}`}>{name === "all" ? "All" : name}</button>
          ))}
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <div className="min-w-0">
            {faqs.length === 0 ? (
              <p className={`${card} p-8 text-center text-muted-foreground`}>No questions found.</p>
            ) : (
              <ul className="border-t border-border">
                {faqs.map((faq) => {
                  const expanded = open === faq.question;
                  const article = getArticle(faq.article);
                  return (
                    <li key={faq.question} className="border-b border-border">
                      <h3>
                        <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : faq.question)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-left text-base font-semibold text-foreground transition-colors hover:text-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:text-lg">
                          {faq.question}
                          <span aria-hidden className={`grid size-9 place-items-center rounded-full border border-border transition-transform duration-300 motion-reduce:transition-none ${expanded ? "rotate-45 bg-primary text-primary-foreground" : ""}`}><Plus className="size-4" /></span>
                        </button>
                      </h3>
                      {expanded && (
                        <div className="pb-6 pr-4 duration-300 animate-in fade-in slide-in-from-top-1 motion-reduce:animate-none md:pr-14">
                          <p className="text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
                          <p className="mt-4 text-sm text-muted-foreground">Learn more in our detailed resources:</p>
                          <ul className="mt-2">
                            <li><Link to={article.to} className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline">{article.title} <ArrowUpRight className="size-3.5" aria-hidden /></Link></li>
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <aside className="min-w-0">
            <div className={`${card} p-6 lg:sticky lg:top-32`}>
              <h3 className="text-lg font-semibold tracking-tight">Related Resources</h3>
              <ul className="mt-4 grid gap-1">
                {RELATED.map((article) => (
                  <li key={article.slug}>
                    <Link to={article.to} className="group block rounded-2xl px-3 py-3 transition-colors hover:bg-muted">
                      <h4 className="text-sm font-semibold text-foreground">{article.title}</h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">{article.summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/resources" className={`${ghostButton} mt-4 w-full`}>View All Resources</Link>
            </div>
          </aside>
        </div>
      </section>

      <Band title="Still have questions?" text="Our customer service team is ready to help you with any questions or concerns.">
        <Link to="/contact-us" className={primaryButton}>Contact Us <ArrowRight className="size-4" aria-hidden /></Link>
      </Band>
    </Page>
  );
}
