import { Link } from "@tanstack/react-router";
import mailSetup from "@/content/guides/mail-setup-on-your-device.html?raw";
import usingYourAccount from "@/content/guides/using-your-account.html?raw";
import { Crumbs, Page, card, container, eyebrow, pageHead } from "@/components/site/page-kit";
import { GUIDES, type Guide } from "@/lib/site-content";

/* Guide text is the site's own static content, saved as HTML in src/content/guides. */
const BODIES: Record<string, string> = { "using-your-account": usingYourAccount, "mail-setup-on-your-device": mailSetup };
const SEE_ALSO: Record<string, string[]> = { "mail-setup-on-your-device": ["using-your-account"] };

function getGuide(slug: string): Guide {
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  return guide;
}

function contents(html: string): { id: string; title: string; nested: boolean }[] {
  return [...html.matchAll(/<h([23]) id="([^"]+)">(.*?)<\/h\1>/g)].map((match) => ({
    id: match[2] ?? "",
    title: (match[3] ?? "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&"),
    nested: match[1] === "3",
  }));
}

export function guideHead(slug: string) {
  const guide = getGuide(slug);
  return pageHead(`${guide.title} — Affordables Guides`, guide.summary);
}

export function GuidePage({ slug }: { slug: string }) {
  const guide = getGuide(slug);
  const html = BODIES[slug] ?? "";
  const toc = contents(html);
  const seeAlso = (SEE_ALSO[slug] ?? []).map(getGuide);
  const list = (
    <ul className="grid gap-0.5 text-sm">
      {toc.map((item) => (
        <li key={item.id} className={item.nested ? "pl-4" : ""}>
          <a href={`#${item.id}`} className={`block rounded-lg px-3 py-1.5 transition-colors hover:bg-muted hover:text-foreground ${item.nested ? "text-muted-foreground/80" : "text-muted-foreground"}`}>{item.title}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <Page>
      <div className={`${container} grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16`}>
        <aside className="hidden lg:block">
          <nav aria-label="Contents" className="sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto pr-2">
            <p className={`${eyebrow} mb-4 px-3`}>Contents</p>
            {list}
          </nav>
        </aside>
        <article className="min-w-0 max-w-3xl">
          <Crumbs items={[{ label: "Guides", to: "/guides" }, { label: "For everyone" }, { label: guide.title }]} />
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tighter text-foreground md:text-5xl">{guide.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{guide.summary}</p>
          <details className={`${card} mt-8 p-5 lg:hidden`}>
            <summary className="cursor-pointer text-sm font-semibold text-foreground">Contents</summary>
            <div className="mt-3">{list}</div>
          </details>
          <div className="site-prose mt-10 border-t border-border pt-10" dangerouslySetInnerHTML={{ __html: html }} />
          {seeAlso.length > 0 && (
            <section className={`${card} mt-12 p-6`}>
              <h2 className="text-sm font-semibold text-foreground">See also</h2>
              <ul className="mt-2 grid gap-1 text-sm">
                {seeAlso.map((other) => <li key={other.slug}><Link to={other.to} className="text-tint underline-offset-4 hover:underline">{other.title}</Link></li>)}
              </ul>
            </section>
          )}
        </article>
      </div>
    </Page>
  );
}
