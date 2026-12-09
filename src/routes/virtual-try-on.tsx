import { Link, createFileRoute } from "@tanstack/react-router";
import { Camera, MousePointerClick, ShoppingBag } from "lucide-react";
import { Band, DARK_DOCUMENT, Page, PageHero, container, ghostButton, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";
import { TryOn } from "@/components/site/try-on";

export const Route = createFileRoute("/virtual-try-on")({
  head: () => pageHead("Virtual Try-On — Affordables", "Turn on your camera and see Affordables frames on your own face, in every colour, before you buy."),
  staticData: DARK_DOCUMENT,
  component: VirtualTryOn,
});

const STEPS = [
  { icon: Camera, title: "Turn on your camera", text: "Allow the camera when your browser asks, and face it in good light. A photo works too." },
  { icon: MousePointerClick, title: "Pick a frame and colour", text: "The frame follows your face as you move. Switch frames and colours as often as you like." },
  { icon: ShoppingBag, title: "Find Your Perfect Match", text: "Once you find a frame you like, view details and add it to your cart." },
];

function VirtualTryOn() {
  return (
    <Page>
      <PageHero kicker="Try before you buy" title="Virtual Try-On" text="Turn on your camera and see our frames on your own face, in every colour we sell them in." />

      <section className={`${container} mt-10 md:mt-14`}>
        <TryOn />
      </section>

      <section className={`${container} mt-20 md:mt-28`}>
        <h2 className={sectionTitle}>How Virtual Try-On Works</h2>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="bg-background p-6 md:p-8">
              <div className="flex items-center justify-between"><Icon className="size-6 text-tint" aria-hidden /><span aria-hidden className="text-sm font-semibold tabular-nums text-muted-foreground">0{index + 1}</span></div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Band title="Not sure which frames suit you?" text="Check out our resources to learn more about choosing frames for your face shape.">
        <Link to="/resources" className={primaryButton}>Face Shape Guides</Link>
        <Link to="/faq" className={ghostButton}>Fit &amp; Size FAQs</Link>
      </Band>
    </Page>
  );
}
