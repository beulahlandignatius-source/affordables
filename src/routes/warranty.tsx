import { Link, createFileRoute } from "@tanstack/react-router";
import { DARK_DOCUMENT, DocPage, pageHead, type DocSection } from "@/components/site/page-kit";
import { CONTACT } from "@/lib/site-content";

export const Route = createFileRoute("/warranty")({
  head: () => pageHead("Warranty Information — Affordables", "Frame and lens warranty coverage at AffordablesGH and how to file a claim."),
  staticData: DARK_DOCUMENT,
  component: () => (
    <DocPage
      kicker="Policies"
      title="Warranty Information"
      text="Have questions about our warranty coverage? We're here to help you find the perfect eyewear solution."
      sections={SECTIONS}
      footer={<p className="border-t border-border pt-8 text-base leading-relaxed text-muted-foreground">For more information about our warranty policies or to file a claim, please visit our <Link to="/contact-us" className="font-medium text-foreground underline underline-offset-4">Contact Page</Link>.</p>}
    />
  ),
});

const SECTIONS: DocSection[] = [
  { id: "our-commitment-to-quality", title: "Our Commitment to Quality", content: <p>At AffordablesGH, we stand behind the quality of our products. All of our frames and lenses are backed by comprehensive warranty coverage to ensure your complete satisfaction.</p> },
  {
    id: "frame-warranty", title: "Frame Warranty", content: (
      <>
        <p>All frames purchased from AffordablesGH come with a 1-year manufacturer's warranty against defects in materials and workmanship.</p>
        <h3>What's Covered:</h3>
        <ul>
          <li>Manufacturing defects</li>
          <li>Material flaws</li>
          <li>Structural integrity issues</li>
          <li>Coating peeling or bubbling (for coated frames)</li>
        </ul>
        <h3>What's Not Covered:</h3>
        <ul>
          <li>Normal wear and tear</li>
          <li>Accidental damage or misuse</li>
          <li>Scratches that occur during regular use</li>
          <li>Lost or stolen frames</li>
          <li>Damage from improper cleaning or storage</li>
        </ul>
      </>
    ),
  },
  {
    id: "lens-warranty", title: "Lens Warranty", content: (
      <>
        <p>All lenses purchased from AffordablesGH come with a 6-month warranty against manufacturing defects.</p>
        <h3>What's Covered:</h3>
        <ul>
          <li>Manufacturing defects</li>
          <li>Coating defects (anti-reflective, scratch-resistant, etc.)</li>
          <li>Issues with prescription accuracy</li>
        </ul>
        <h3>What's Not Covered:</h3>
        <ul>
          <li>Scratches from normal wear</li>
          <li>Damage due to improper cleaning</li>
          <li>Prescription changes after purchase</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-to-file-a-warranty-claim", title: "How to File a Warranty Claim", content: (
      <ol>
        <li>Contact our customer service team at <a href={CONTACT.emailHref}>{CONTACT.email}</a> or call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
        <li>Provide your order number and a description of the issue</li>
        <li>Include photos of the damaged product if possible</li>
        <li>Our team will evaluate your claim and respond within 2 business days</li>
        <li>If approved, we will provide instructions for returning the product or issuing a replacement</li>
      </ol>
    ),
  },
];
