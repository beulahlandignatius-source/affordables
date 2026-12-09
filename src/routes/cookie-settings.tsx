import { Link, createFileRoute } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import { DARK_DOCUMENT, Page, PageHero, card, container, pageHead } from "@/components/site/page-kit";

export const Route = createFileRoute("/cookie-settings")({
  head: () => pageHead("Cookie Settings — Affordables", "Which cookies the AffordablesGH shop uses."),
  staticData: DARK_DOCUMENT,
  component: CookieSettings,
});

function CookieSettings() {
  return (
    <Page>
      <PageHero kicker="Privacy" title="Cookie settings" />
      <section className={`${container} mt-10`}>
        <div className={`${card} grid max-w-3xl gap-5 p-6 md:grid-cols-[auto_minmax(0,1fr)] md:p-10`}>
          <span className="grid size-12 place-items-center rounded-full bg-muted text-tint"><Cookie className="size-6" aria-hidden /></span>
          <p className="text-lg leading-relaxed text-muted-foreground">
            We do not use optional cookies at the moment. Only the cookies the shop needs to work (sign-in and cart) are used. More in our{" "}
            <Link to="/privacy-policy" className="font-medium text-foreground underline underline-offset-4">Privacy Policy</Link>.
          </p>
        </div>
      </section>
    </Page>
  );
}
