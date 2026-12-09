import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { Band, DARK_DOCUMENT, Page, PageHero, PreviewNote, card, container, field, ghostButton, label, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";
import { CONTACT } from "@/lib/site-content";

export const Route = createFileRoute("/contact-us")({
  head: () => pageHead("Contact Us — Affordables", "Have a question about an order, a product or our services? Send us a message or reach us by email or phone."),
  staticData: DARK_DOCUMENT,
  component: ContactUs,
});

const iconBox = "grid size-11 shrink-0 place-items-center rounded-full bg-muted text-tint";
const contactLink = "break-all font-semibold text-foreground underline-offset-4 hover:underline";

function ContactUs() {
  const [sent, setSent] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <Page>
      <PageHero kicker="Get in touch" title="Contact Us" text="Have a question about an order, a product or our services? Send us a message or reach us using the details below." />
      <div className={`${container} mt-12 grid gap-5 md:mt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]`}>
        <div className="grid content-start gap-5">
          <section className={`${card} p-6 md:p-8`}>
            <span className={iconBox}><Mail className="size-5" aria-hidden /></span>
            <h3 className="mt-5 text-xl font-semibold tracking-tight">Email Us</h3>
            <p className="mt-1 text-sm text-muted-foreground">Our friendly team is here to help.</p>
            <p className="mt-4"><a href={CONTACT.emailHref} className={contactLink}>{CONTACT.email}</a></p>
          </section>
          <section className={`${card} p-6 md:p-8`}>
            <span className={iconBox}><Phone className="size-5" aria-hidden /></span>
            <h3 className="mt-5 text-xl font-semibold tracking-tight">Call Us</h3>
            <p className="mt-1 text-sm text-muted-foreground">Speak to our team directly.</p>
            <p className="mt-4"><a href={CONTACT.phoneHref} className={contactLink}>{CONTACT.phone}</a></p>
            <p className="mt-2 text-sm text-muted-foreground">Complaints: <a href={CONTACT.complaintsHref} className="font-medium text-foreground underline-offset-4 hover:underline">{CONTACT.complaints}</a></p>
          </section>
          <section className={`${card} p-6 md:p-8`}>
            <span className={iconBox}><MapPin className="size-5" aria-hidden /></span>
            <h2 className="mt-5 text-xl font-semibold tracking-tight">Visit us</h2>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <p className="truncate text-sm text-foreground">{CONTACT.phone}</p>
              <a href={CONTACT.phoneHref} className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground">Call Now</a>
            </div>
            <p className="mt-3 break-all border-t border-border pt-3 text-sm text-muted-foreground">{CONTACT.email}</p>
          </section>
        </div>
        <section className={`${card} p-6 md:p-10`}>
          <h2 className={sectionTitle}>Send Us a Message</h2>
          <form onSubmit={onSubmit} className="mt-8 grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="min-w-0"><label htmlFor="name" className={label}>Your Name</label><input id="name" name="name" type="text" placeholder="John Doe" required className={field} /></div>
              <div className="min-w-0"><label htmlFor="email" className={label}>Email Address</label><input id="email" name="email" type="email" placeholder="john@example.com" required className={field} /></div>
            </div>
            <div><label htmlFor="subject" className={label}>Subject</label><input id="subject" name="subject" type="text" placeholder="How can we help you?" required className={field} /></div>
            <div><label htmlFor="message" className={label}>Message</label><textarea id="message" name="message" rows={7} placeholder="Please describe your inquiry..." required className={`${field} h-auto py-3 leading-relaxed`} /></div>
            <div className="sr-only" aria-hidden><label htmlFor="website">Leave this field empty</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
            {sent && <PreviewNote>This is a design preview, so your message was not sent.</PreviewNote>}
            <div><button type="submit" className={primaryButton}><Send className="size-4" aria-hidden /> Send Message</button></div>
          </form>
        </section>
      </div>
      <Band title="Frequently Asked Questions" text="Find answers to common questions about our services and products.">
        <Link to="/frequently-asked-questions" className={ghostButton}>View All FAQs <ArrowRight className="size-4" aria-hidden /></Link>
      </Band>
    </Page>
  );
}
