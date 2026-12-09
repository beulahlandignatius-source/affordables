import { Link, createFileRoute } from "@tanstack/react-router";
import { DARK_DOCUMENT, DocPage, pageHead, type DocSection } from "@/components/site/page-kit";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms of Service — Affordables", "The terms for accounts, orders, payment, delivery and reviews at AffordablesGH."),
  staticData: DARK_DOCUMENT,
  component: () => <DocPage kicker="Legal" title="Terms of Service" sections={SECTIONS} />,
});

const SECTIONS: DocSection[] = [
  {
    id: "your-account", title: "Your account", content: (
      <ul>
        <li>Keep your login details private. You are responsible for what happens under your account.</li>
        <li>Give us accurate details when you register and keep them up to date.</li>
      </ul>
    ),
  },
  {
    id: "orders-and-prices", title: "Orders and prices", content: (
      <ul>
        <li>Prices are in Ghana cedis (GHS) and are shown at checkout.</li>
        <li>An order is confirmed when we receive confirmed payment, or when we accept a pay on delivery order.</li>
      </ul>
    ),
  },
  { id: "payment", title: "Payment", content: <p>You pay through the methods offered at checkout: card, or mobile money through our payment providers.</p> },
  {
    id: "pickup-and-delivery", title: "Pickup and delivery", content: (
      <ul>
        <li>Pickup orders are held for the period shown on your order. After that period we may cancel the order.</li>
        <li>Delivery times shown at checkout are estimates.</li>
      </ul>
    ),
  },
  { id: "returns-and-warranty", title: "Returns and warranty", content: <p>Our returns and warranty conditions are on the <Link to="/returns-policy">Returns Policy</Link> and <Link to="/warranty">Warranty Information</Link> pages.</p> },
  {
    id: "reviews", title: "Reviews", content: (
      <ul>
        <li>Write honest reviews about products you have bought from us.</li>
        <li>Do not post reviews that are offensive, abusive, false or that share personal information.</li>
        <li>We may hide a review that is reported several times, and we may stop an account from posting reviews if it breaks these rules.</li>
      </ul>
    ),
  },
  { id: "changes-and-contact", title: "Changes and contact", content: <p>We may update these terms. The date of the latest change is shown on this page. For questions, use the details on the <Link to="/contact-us">Contact Us</Link> page.</p> },
];
