import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, AtSign, Instagram, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { container } from "@/components/site/page-kit";
import { SOCIALS } from "@/lib/site-content";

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

const ICONS = { Instagram, Threads: AtSign, WhatsApp: MessageCircle };

/** The shop's social pages as a row of cards. */
export function SocialCards({ title, text }: { title: ReactNode; text: string }) {
  return (
    <section aria-labelledby="socials-title" className={`${container} mt-24 md:mt-32`}>
      <SectionIntro id="socials-title" kicker="Stay close" title={title} text={text} />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SOCIALS.map((social, index) => {
          const Icon = ICONS[social.network];
          return (
            <li key={social.href} className="min-w-0">
              <Reveal delay={index * 70} className="h-full">
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-tint/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none">
                  <span className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="size-5" aria-hidden /></span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none" aria-hidden />
                  </span>
                  <span className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">{social.network}</span>
                  <span className="mt-1 truncate text-xl font-semibold tracking-tight text-foreground">{social.handle}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{social.note}</span>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
