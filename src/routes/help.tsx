import { useState, type FormEvent } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Mail, Phone, Search, UserRound } from "lucide-react";
import { DARK_DOCUMENT, Page, PageHero, card, container, eyebrow, field, ghostButton, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";
import { CONTACT, FAQS, GUIDES } from "@/lib/site-content";

export const Route = createFileRoute("/help")({
  head: () => pageHead("Support & Help — Affordables", "Search our answers and guides, or reach the AffordablesGH team."),
  staticData: DARK_DOCUMENT,
  component: Help,
});

const ACCOUNT_GUIDE = GUIDES.filter((guide) => guide.slug === "using-your-account");

function Help() {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const onSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void navigate({ to: "/frequently-asked-questions", search: { q: text.trim() } });
  };
  return (
    <Page>
      <PageHero kicker="Help centre" title="Support & Help" text="Search our answers and guides, or reach us below.">
        <form onSubmit={onSearch} role="search" className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input type="search" value={text} onChange={(event) => setText(event.target.value)} aria-label="Search help" placeholder="How can we help? e.g. delivery, returns" className={`${field} h-14 rounded-full bg-card pl-13 pr-28 text-base`} />
          <button type="submit" className="absolute right-2 top-2 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">Search</button>
        </form>
      </PageHero>

      <div className={`${container} mt-14 grid gap-14 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]`}>
        <div className="grid content-start gap-12">
          <section>
            <h2 className={sectionTitle}>Browse by topic</h2>
            <ul className="mt-6 grid gap-4">
              <li className={`${card} p-6`}>
                <span className="grid size-11 place-items-center rounded-full bg-muted text-tint"><UserRound className="size-5" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">Your account</h3>
                <ul className="mt-2">
                  {ACCOUNT_GUIDE.map((guide) => (
                    <li key={guide.slug}><Link to={guide.to} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">{guide.title} <ArrowRight className="size-3.5" aria-hidden /></Link></li>
                  ))}
                </ul>
              </li>
            </ul>
          </section>
          <section>
            <h2 className={sectionTitle}>Popular guides</h2>
            <ul className="mt-6 grid gap-4">
              {ACCOUNT_GUIDE.map((guide) => (
                <li key={guide.slug}>
                  <Link to={guide.to} className={`${card} group grid grid-cols-[auto_minmax(0,1fr)] gap-4 p-6 transition-colors hover:border-tint/50`}>
                    <BookOpen className="mt-0.5 size-5 text-tint" aria-hidden />
                    <span className="min-w-0">
                      <span className="block text-base font-semibold text-foreground">{guide.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{guide.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/guides" className={`${ghostButton} mt-5`}>All guides <ArrowRight className="size-4" aria-hidden /></Link>
          </section>
        </div>

        <section className="min-w-0">
          <h2 className={sectionTitle}>Common questions</h2>
          <ul className="mt-6 border-t border-border">
            {FAQS.slice(0, 3).map((faq) => (
              <li key={faq.question} className="border-b border-border py-6">
                <p className="text-base font-semibold text-foreground md:text-lg">{faq.question}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer.slice(0, 200)}…</p>
              </li>
            ))}
          </ul>
          <Link to="/frequently-asked-questions" className={`${ghostButton} mt-6`}>All questions <ArrowRight className="size-4" aria-hidden /></Link>
        </section>
      </div>

      <section className={`${container} mt-20 md:mt-28`}>
        <p className={eyebrow}>Still need a hand?</p>
        <div className={`${card} mt-5 grid gap-8 p-6 md:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center`}>
          <div className="min-w-0">
            <h2 className={sectionTitle}>Still need help? Talk to us</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              <li><a href={CONTACT.emailHref} className={ghostButton}><Mail className="size-4" aria-hidden /> <span>{CONTACT.email}</span></a></li>
              <li><a href={CONTACT.phoneHref} className={ghostButton}><Phone className="size-4" aria-hidden /> {CONTACT.phone}</a></li>
            </ul>
          </div>
          <Link to="/contact-us" className={primaryButton}>Open the Contact page <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </section>
    </Page>
  );
}
