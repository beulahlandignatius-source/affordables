import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Band, DARK_DOCUMENT, Page, PageHero, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";

export const Route = createFileRoute("/about-us")({
  head: () => pageHead("About Us — Affordables", "About AffordablesGH, premium eyewear in Ghana."),
  staticData: DARK_DOCUMENT,
  component: AboutUs,
});

const PHOTOS = [
  { src: "/site-assets/e5be2e4611ce693f.avif", alt: "Customer wearing glasses", className: "row-span-2" },
  { src: "/site-assets/19577ae2207c4772.avif", alt: "Customer Emma wearing Kira Round Frames", className: "" },
  { src: "/site-assets/88a6b7b99ef7199e.avif", alt: "Customer Sarah wearing Asena Designer Frames", className: "" },
];

function AboutUs() {
  return (
    <Page>
      <PageHero
        kicker="Our story"
        title="About AffordablesGH"
        text="AffordablesGH sells eyewear in Ghana."
        aside={
          <div className="grid h-[22rem] grid-cols-2 grid-rows-2 gap-3 md:h-[30rem] md:gap-4">
            {PHOTOS.map((photo, index) => (
              <div key={photo.src} className={`overflow-hidden rounded-[1.75rem] bg-muted ${photo.className}`}>
                <img src={photo.src} alt={photo.alt} width={500} height={750} decoding="async" {...(index === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} className="size-full object-cover" />
              </div>
            ))}
          </div>
        }
      >
        <p className="max-w-xl border-l-2 border-tint/50 pl-5 text-base leading-relaxed text-muted-foreground">The full About us story will be added here once the owner has approved it.</p>
        <Link to="/store" className={`${primaryButton} mt-8`}>Browse Our Collections <ArrowRight className="size-4" aria-hidden /></Link>
      </PageHero>
      <Band title="Questions?" text="Browse our collections or contact us with any question.">
        <Link to="/store" className={primaryButton}>Browse Collections</Link>
        <Link to="/contact-us" className={ghostButton}>Contact Us</Link>
      </Band>
    </Page>
  );
}
