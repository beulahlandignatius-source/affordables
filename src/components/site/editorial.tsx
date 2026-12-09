import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/site/motion";
import { container } from "@/components/site/page-kit";
import { SocialLinks } from "@/components/site/social-links";

/* Editorial building blocks shared by About, Resources, Promotions and Find by code:
   centred headings with an italic tinted phrase, small dotted labels, and labelled photos. */

/** The italic, tinted phrase inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-medium italic text-tint">{children}</em>;
}

/** Small uppercase label with a dot, set above a heading. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground ${className}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-gold" />{children}
    </p>
  );
}

export const displayTitle = "text-balance text-4xl font-semibold leading-[1.04] tracking-tighter text-foreground sm:text-5xl lg:text-6xl";
export const sectionHeading = "text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-5xl";

/** Centred heading block for a section. */
export function SectionIntro({ kicker, title, text, id }: { kicker: string; title: ReactNode; text?: ReactNode; id?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className={`${sectionHeading} mt-4`}>{title}</h2>
      {text && <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

/** A floating label pinned to a point on a photo, with a marker dot. */
export function Pin({ children, className = "", index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  return (
    <span style={{ "--i": index } as CSSProperties} className={`anim-float glass-chip pointer-events-none absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-medium ${className}`}>
      <span aria-hidden className="relative grid size-2 place-items-center"><span className="absolute size-2 rounded-full bg-gold motion-safe:animate-ping" /><span className="size-2 rounded-full bg-gold" /></span>
      {children}
    </span>
  );
}

/** The shop's social pages as a row of outlined tiles. */
export function SocialCards({ title, text }: { title: ReactNode; text: string }) {
  return (
    <section aria-labelledby="socials-title" className={`${container} mt-24 md:mt-32`}>
      <SectionIntro id="socials-title" kicker="Stay close" title={title} text={text} />
      <Reveal className="mx-auto mt-10 max-w-3xl"><SocialLinks large className="max-sm:grid-cols-1" /></Reveal>
    </section>
  );
}
