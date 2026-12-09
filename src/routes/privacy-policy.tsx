import { Link, createFileRoute } from "@tanstack/react-router";
import { DARK_DOCUMENT, DocPage, pageHead, type DocSection } from "@/components/site/page-kit";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("Privacy Policy — Affordables", "What AffordablesGH collects, why we use it and your rights."),
  staticData: DARK_DOCUMENT,
  component: () => <DocPage kicker="Legal" title="Privacy Policy" sections={SECTIONS} />,
});

const SECTIONS: DocSection[] = [
  { id: "who-we-are", title: "Who we are", content: <p>Affordables (AffordablesGH) sells eyewear online and in our Ghana store. Our contact details are on the <Link to="/contact-us">Contact Us</Link> page.</p> },
  {
    id: "what-we-collect", title: "What we collect", content: (
      <ul>
        <li>Account details: your name, email address, phone number and password. Your password is stored only as a one-way hash, never as plain text.</li>
        <li>Delivery and billing addresses, wishlist items and unpaid carts.</li>
        <li>Orders and invoices: what you bought, the prices, your delivery or pickup choice, and the payment reference from our payment providers (Paystack, Flutterwave and MTN Mobile Money). We never store your full card number.</li>
        <li>Prescription orders: at checkout you tell us that your order needs a prescription, and we flag the order. Our team then continues the order with you on WhatsApp. Our website does not ask for, upload or store your prescription, lens values or any other medical details. The WhatsApp chat is governed by WhatsApp's own terms and privacy policy.</li>
        <li>Reviews you write, and any photos you attach to them.</li>
        <li>When you use our mobile app: a push notification identity and basic device information.</li>
      </ul>
    ),
  },
  {
    id: "why-we-use-it", title: "Why we use it", content: (
      <ul>
        <li>To take and deliver your orders, take payment, send invoices and receipts, and tell you where your order is.</li>
        <li>To fill a prescription order, which our team continues with you on WhatsApp.</li>
        <li>To keep your account secure and to prevent fraud.</li>
        <li>To answer your messages.</li>
      </ul>
    ),
  },
  {
    id: "what-we-do-not-do", title: "What we do not do", content: (
      <ul>
        <li>We do not use your data for tracking or advertising.</li>
        <li>We never use prescription orders for marketing.</li>
        <li>Our virtual try-on works on your device. The camera image and any photo you use for it are never uploaded or saved by us. A snapshot is saved only if you choose to download it.</li>
        <li>We send marketing messages only if you opt in, and you can opt out at any time.</li>
      </ul>
    ),
  },
  {
    id: "how-long-we-keep-it", title: "How long we keep it", content: (
      <ul>
        <li>Orders and invoices are kept for as long as we need them for accounting and tax records.</li>
        <li>When you delete your account, we remove your personal details, delete your saved addresses, wishlist and unpaid carts, and keep your orders and the invoices we already issued, because we must keep our sales records. Your reviews stay and show "Former customer". Invoices keep the name and contact details printed on them when they were issued.</li>
        <li>We keep a deletion record that holds your email address and phone number, encrypted, for 24 months, so that we can deal with fraud and legal claims. It is then deleted automatically.</li>
      </ul>
    ),
  },
  {
    id: "your-rights", title: "Your rights", content: (
      <ul>
        <li>You can see and correct your details in your account.</li>
        <li>You can delete your account from your account settings, or on the delete account page at /delete-account.</li>
        <li>For any other request about your data, contact us.</li>
      </ul>
    ),
  },
  { id: "who-we-share-it-with", title: "Who we share it with", content: <p>We share your data only with the providers that run our payments, website, email and mobile app for us. We do not sell it.</p> },
  { id: "changes-to-this-policy", title: "Changes to this policy", content: <p>When we change this policy, we will update this page and the date of the change.</p> },
];
