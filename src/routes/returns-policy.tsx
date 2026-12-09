import { createFileRoute } from "@tanstack/react-router";
import { DARK_DOCUMENT, DocPage, pageHead, type DocSection } from "@/components/site/page-kit";

export const Route = createFileRoute("/returns-policy")({
  head: () => pageHead("Shipping & Returns Policy — Affordables", "Shipping times, costs, order tracking and the 30-day returns policy at AffordablesGH."),
  staticData: DARK_DOCUMENT,
  component: () => <DocPage kicker="Policies" title="Shipping & Returns Policy" text="Have questions about our shipping and returns? feel free to reach out to our dedicated support team." sections={SECTIONS} />,
});

const SECTIONS: DocSection[] = [
  {
    id: "shipping-information", title: "Shipping Information", content: (
      <>
        <h3>Shipping Times</h3>
        <p>We strive to process and ship all orders within 1-2 business days.</p>
        <ul>
          <li>Standard Shipping: 3-5 business days</li>
          <li>Expedited Shipping: 2-3 business days</li>
          <li>Express Shipping: 1-2 business days</li>
        </ul>
        <h3>Shipping Costs</h3>
        <ul>
          <li>Standard Shipping: priced by your delivery location and shown at checkout. Free delivery is available with promo codes</li>
        </ul>
        <p>International shipping is available to select countries. Rates are calculated at checkout.</p>
        <h3>Order Tracking</h3>
        <p>Once your order ships, you will receive a shipping confirmation email with tracking information. You can track your order status by clicking the tracking number in your email or by logging into your account.</p>
      </>
    ),
  },
  {
    id: "returns-policy", title: "Returns Policy", content: (
      <>
        <h3>30-Day Satisfaction Guarantee</h3>
        <p>We want you to be completely satisfied with your purchase. If for any reason you're not happy with your glasses, you can return them within 30 days of delivery for a full refund or exchange.</p>
        <h3>Return Process</h3>
        <ol>
          <li>Contact our customer service team to initiate your return</li>
          <li>Package your unused, undamaged item in its original packaging</li>
          <li>Include the return form provided in your original package</li>
          <li>Ship your return using the prepaid shipping label provided</li>
        </ol>
        <p>Once we receive your return, please allow 5-7 business days for your refund to be processed.</p>
        <h3>Exceptions</h3>
        <p>The following items cannot be returned:</p>
        <ul>
          <li>Custom prescription lenses that have been made to your specifications</li>
          <li>Personal items like contact lenses once the box has been opened</li>
          <li>Sale items marked as final sale</li>
        </ul>
      </>
    ),
  },
];
