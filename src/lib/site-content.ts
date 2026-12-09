import type { SiteLink } from "@/lib/site-nav";
import frameTortoise from "@/assets/brand/frame-acetate.webp.asset.json";
import framesBrowline from "@/assets/brand/frames-browline.webp.asset.json";
import framesTrio from "@/assets/brand/frames-trio.webp.asset.json";
import lensFitting from "@/assets/brand/lens-fitting.webp.asset.json";
import portraitAdjust from "@/assets/brand/portrait-adjust.webp.asset.json";
import portraitQuavo from "@/assets/brand/portrait-quavo.webp.asset.json";
import sunniesCase from "@/assets/brand/sunnies-pair.webp.asset.json";
import unboxing from "@/assets/brand/unboxing.webp.asset.json";
import shoppingBag from "@/assets/brand/shopping-bag.webp.asset.json";
import guideAccount from "@/assets/guides/guide-account.webp.asset.json";
import guideCare from "@/assets/guides/guide-care.webp.asset.json";
import guideMail from "@/assets/guides/guide-mail.webp.asset.json";
import guidePd from "@/assets/guides/guide-pd.webp.asset.json";
import guidePrescription from "@/assets/guides/guide-prescription.webp.asset.json";


/** Text and lists shown on the redesigned supporting pages; values come from the imported site. */

export const CONTACT = {
  email: "hello@affordablesgh.com",
  emailHref: "mailto:hello@affordablesgh.com",
  phone: "+233 30 000 0001",
  phoneHref: "tel:+233300000001",
  complaints: "+233 30 000 0002",
  complaintsHref: "tel:+233300000002",
};

export type Faq = { question: string; answer: string; category: string; article: string };

export const FAQ_CATEGORIES = ["General", "Prescription", "Lenses", "Frames", "Ordering", "Shipping", "Care", "Warranty"];

export const FAQS: Faq[] = [
  {"question": "What are the different types of prescription lenses available?", "answer": "We offer several types of prescription lenses to suit different vision needs: single vision lenses (for one visual distance), bifocal lenses (with two distinct viewing areas for near and far vision), and progressive lenses (multifocal lenses without visible lines, providing smooth transition between different visual distances). The right type depends on your specific prescription and lifestyle needs.", "category": "Lenses", "article": "screen-time-and-your-eyes"},
  {"question": "What's the difference between progressive and bifocal lenses?", "answer": "Bifocal lenses have two distinct areas with a visible line separating them - typically the upper portion for distance viewing and the lower portion for near vision. Progressive lenses provide correction for near, intermediate, and distance vision without visible lines, offering a more gradual transition between the different prescriptions. Progressive lenses typically look more aesthetically pleasing but may require an adjustment period.", "category": "Lenses", "article": "screen-time-and-your-eyes"},
  {"question": "How do I understand eyeglass frame measurements?", "answer": "Frame measurements are typically represented by three numbers, such as 52-18-140. The first number (52) represents the lens width in millimeters. The second number (18) indicates the bridge width, or the distance between the lenses. The third number (140) shows the temple length, measuring from the hinge to the tip that goes behind your ear. Finding frames with measurements that complement your face size is key to comfortable, properly fitting eyewear.", "category": "Frames", "article": "how-glasses-should-fit"},
  {"question": "How do I choose frames that match my face shape?", "answer": "Different frame styles complement different face shapes. For round faces, angular or rectangular frames add definition. For square faces, rounded-sm frames soften angles. Oval faces can wear most styles. Heart-shaped faces look great with frames wider at the bottom or rimless styles. Diamond faces suit cat-eye or oval frames. The key is to create balance by choosing frames that contrast with your face shape.", "category": "Frames", "article": "glasses-care-in-heat-and-dust"},
  {"question": "Why are some lenses thicker than others?", "answer": "Lens thickness depends primarily on three factors: your prescription strength, the lens material/index, and the frame size/shape. Stronger prescriptions (especially for nearsightedness) naturally require thicker lenses. Higher-index materials can create thinner lenses for the same prescription. Larger frames or frames with edges far from the center will result in thicker edges for minus prescriptions. We offer various lens indexes from 1.50 to 1.74 to accommodate different prescription strengths.", "category": "Lenses", "article": "lens-types-in-plain-words"},
  {"question": "What are high-index lenses and who should use them?", "answer": "High-index lenses are made from materials that bend light more efficiently, allowing them to be thinner and lighter than standard lenses with the same prescription. They're recommended for moderate to strong prescriptions (typically +/-2.50 and above). While they cost more than standard lenses, high-index lenses provide better aesthetics, reduced weight for comfort, and less visual distortion at the edges. We offer indexes of 1.61, 1.67, and 1.74 for increasingly stronger prescriptions.", "category": "Lenses", "article": "lens-types-in-plain-words"},
  {"question": "Do I need blue light filtering lenses?", "answer": "Blue light filtering lenses may be beneficial if you spend significant time looking at digital screens. They filter a portion of the blue light emitted by screens, which may help reduce digital eye strain and potentially improve sleep patterns. Consider blue light filtering if you experience eye fatigue, have trouble sleeping after screen use, or spend more than 4 hours daily with digital devices. We offer this as an optional coating on all lens types.", "category": "Lenses", "article": "frames-for-your-face-shape"},
  {"question": "How can I reduce eye strain when using digital devices?", "answer": "To reduce digital eye strain, follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Additionally, position your screen at arm's length and slightly below eye level, adjust screen brightness to match your surroundings, use proper lighting to minimize glare, and consider blue light filtering lenses. It's also important to maintain proper hydration and remember to blink regularly, as screen use can reduce blinking and cause dry eyes.", "category": "General", "article": "frames-for-your-face-shape"},
  {"question": "What's the best way to clean my glasses?", "answer": "The best way to clean your glasses is to first rinse them under lukewarm water to remove debris, then apply a drop of mild dish soap to your fingertips and gently clean all surfaces of the lenses and frames. Rinse thoroughly to remove all soap, then dry with a clean, lint-free cloth (microfiber is ideal). Avoid dry-cleaning your lenses, using household cleaners, hot water, paper products, or tissues, all of which can damage your lenses or their coatings.", "category": "Care", "article": "frame-size-numbers-explained"},
  {"question": "Can scratched lenses be repaired?", "answer": "Unfortunately, once lenses are scratched, they cannot be truly repaired. Minor surface scratches might be temporarily less visible using commercial products containing wax or polish, but these are only cosmetic fixes. For significant scratches that affect vision, lens replacement is necessary. To prevent scratches, always store glasses in a hard case when not wearing them, clean them properly, and avoid placing them lens-down on any surface.", "category": "Care", "article": "frame-size-numbers-explained"},
];

/** Questions in one topic ("all" for every topic) whose question or answer contains the search text. */
export function filterFaqs(category: string, text: string): Faq[] {
  const needle = text.trim().toLowerCase();
  return FAQS.filter((faq) => (category === "all" || faq.category === category) && (needle === "" || `${faq.question} ${faq.answer}`.toLowerCase().includes(needle)));
}

export type Article = {
  slug: string;
  to: SiteLink["to"];
  title: string;
  summary: string;
  category: string;
  date: string;
  shortDate: string;
  tags: string[];
  /** Reading time in minutes. */
  minutes: number;
  image: string;
  imageAlt: string;
};

export const ARTICLE_CATEGORIES: { key: string; label: string }[] = [
  { key: "eyehealth", label: "Eye Health" },
  { key: "fitguide", label: "Fit Guides" },
  { key: "lensguide", label: "Lens Guides" },
  { key: "caretips", label: "Care & Maintenance" },
  { key: "faceshape", label: "Face Shape Guides" },
  { key: "framesize", label: "Frame Size Information" },
  { key: "framematerial", label: "Frame Materials" },
];

/* Article text lives in src/content/articles/<slug>.html; photos are the shop's own. */
export const ARTICLES: Article[] = [
  { slug: "screen-time-and-your-eyes", to: "/resources/screen-time-and-your-eyes", title: "Screen time and your eyes: what actually helps", summary: "Why screens tire your eyes, the 20-20-20 habit, and an honest look at blue-light glasses.", category: "eyehealth", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Blue light", "Screen time"], minutes: 2, image: portraitQuavo.url, imageAlt: "A woman smiling in Quavo blue-light frames" },
  { slug: "how-glasses-should-fit", to: "/resources/how-glasses-should-fit", title: "How glasses should fit: a five-point check", summary: "Width, bridge, eye position, arms and the smile test, so your frames stay put all day.", category: "fitguide", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Fit"], minutes: 2, image: portraitAdjust.url, imageAlt: "A woman adjusting her dark-framed glasses" },
  { slug: "lens-types-in-plain-words", to: "/resources/lens-types-in-plain-words", title: "Lens types in plain words", summary: "Single vision, bifocal, blue-light cut and photochromic: what each lens does and who it suits.", category: "lensguide", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Prescription", "Photochromic"], minutes: 2, image: lensFitting.url, imageAlt: "A lens being fitted by hand at Affordables" },
  { slug: "sunglasses-uv-and-polarised", to: "/resources/sunglasses-uv-and-polarised", title: "Sunglasses that protect: UV400 and polarised explained", summary: "Dark lenses are not the same as safe lenses. What to look for on the label before you buy.", category: "lensguide", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Sunglasses", "UV"], minutes: 2, image: sunniesCase.url, imageAlt: "Round grey sunglasses beside their Affordables case" },
  { slug: "glasses-care-in-heat-and-dust", to: "/resources/glasses-care-in-heat-and-dust", title: "Keeping glasses clear through heat, dust and Harmattan", summary: "The everyday habits that scratch lenses and warp frames, and the simple routine that prevents it.", category: "caretips", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Care"], minutes: 2, image: unboxing.url, imageAlt: "Glasses in their pouch beside a soft case" },
  { slug: "frame-size-numbers-explained", to: "/resources/frame-size-numbers-explained", title: "What the three numbers on your frame mean", summary: "Lens width, bridge and arm length: how to read them and use them to buy the right size online.", category: "framesize", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Sizing"], minutes: 2, image: framesTrio.url, imageAlt: "Three acetate frames with their sizes printed on the arms" },
  { slug: "acetate-metal-or-tr90", to: "/resources/acetate-metal-or-tr90", title: "Acetate, metal or TR90: choosing a frame material", summary: "How each material feels, ages and adjusts, and which one fits the way you live.", category: "framematerial", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Materials"], minutes: 2, image: frameTortoise.url, imageAlt: "A tortoiseshell acetate frame on a magazine" },
  { slug: "frames-for-your-face-shape", to: "/resources/frames-for-your-face-shape", title: "Frames for your face shape, without the rulebook", summary: "One idea, six face shapes and three checks that matter more than any chart.", category: "faceshape", date: "December 9, 2026", shortDate: "Dec 9, 2026", tags: ["Style"], minutes: 2, image: framesBrowline.url, imageAlt: "Browline frames laid on a magazine" },
];

export function getArticle(slug: string): Article {
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}

export function articleCategoryLabel(key: string): string {
  return ARTICLE_CATEGORIES.find((category) => category.key === key)?.label ?? key;
}

/** Articles in one category ("all" for every category) whose title, summary or tags contain the search text. */
export function filterArticles(category: string, text: string): Article[] {
  const needle = text.trim().toLowerCase();
  return ARTICLES.filter((article) => (category === "all" || article.category === category) && (needle === "" || `${article.title} ${article.summary} ${article.tags.join(" ")}`.toLowerCase().includes(needle)));
}

/** Other articles in the same category. */
export function relatedArticles(article: Article): Article[] {
  return ARTICLES.filter((other) => other.category === article.category && other.slug !== article.slug);
}

export type GuideGroup = "Eyewear" | "Your account";
export type Guide = { slug: string; to: SiteLink["to"]; title: string; summary: string; group: GuideGroup; image: string; alt: string };
export const GUIDE_GROUPS: GuideGroup[] = ["Eyewear", "Your account"];

/* Guide text lives in src/content/guides/<slug>.html. */
export const GUIDES: Guide[] = [
  { slug: "how-to-read-your-prescription", to: "/guides/how-to-read-your-prescription", title: "How to read your prescription", summary: "What OD, OS, SPH, CYL, AXIS, ADD and PD mean, and how to copy them without mistakes.", group: "Eyewear", image: guidePrescription.url, alt: "Gold round glasses resting on a paper form beside a pen" },
  { slug: "how-to-measure-your-pd", to: "/guides/how-to-measure-your-pd", title: "How to measure your PD", summary: "Measure the distance between your pupils at home with a ruler and a mirror, or with a friend.", group: "Eyewear", image: guidePd.url, alt: "Black glasses beside a clear ruler and a hand mirror" },
  { slug: "find-your-frame-size", to: "/guides/find-your-frame-size", title: "Find your frame size", summary: "Two ways to pick the right size: copy a pair that fits, or measure your face.", group: "Eyewear", image: framesTrio.url, alt: "Three frames in different colours" },
  { slug: "choosing-your-lenses", to: "/guides/choosing-your-lenses", title: "Choosing your lenses", summary: "Match a lens type to your prescription and your day, step by step.", group: "Eyewear", image: lensFitting.url, alt: "A lens being fitted by hand at Affordables" },
  { slug: "ordering-prescription-glasses", to: "/guides/ordering-prescription-glasses", title: "Ordering prescription glasses", summary: "From choosing a frame to sending your prescription, checking out and following your order.", group: "Eyewear", image: unboxing.url, alt: "A customer's unboxing: glasses in a pouch beside a soft case" },
  { slug: "caring-for-your-glasses", to: "/guides/caring-for-your-glasses", title: "Caring for your glasses", summary: "A daily and weekly routine for cleaning, storing and handling your glasses.", group: "Eyewear", image: guideCare.url, alt: "Tortoiseshell glasses on a cleaning cloth beside their case and a spray bottle" },
  { slug: "getting-used-to-new-glasses", to: "/guides/getting-used-to-new-glasses", title: "Getting used to new glasses", summary: "What is normal in the first days, how to adapt faster, and when to contact us.", group: "Eyewear", image: portraitAdjust.url, alt: "A woman adjusting her dark-framed Affordables glasses" },
  { slug: "delivery-pickup-and-tracking", to: "/guides/delivery-pickup-and-tracking", title: "Delivery, pick-up and tracking", summary: "How your order reaches you, what delivery costs and how to follow each step.", group: "Eyewear", image: shoppingBag.url, alt: "An Affordables shopping bag being handed over" },
  { slug: "using-your-account", to: "/guides/using-your-account", title: "Using your account", summary: "Everything a buyer needs: signing in, placing and paying for an order, following it, invoices, your addresses, your wishlist and closing your account.", group: "Your account", image: guideAccount.url, alt: "A phone, clear glasses and a navy shopping bag" },
  { slug: "mail-setup-on-your-device", to: "/guides/mail-setup-on-your-device", title: "Set up your shop e-mail on your device", summary: "How to add your shop e-mail account to Android, iPhone and iPad, Outlook, Apple Mail, Thunderbird, or use it in a browser.", group: "Your account", image: guideMail.url, alt: "Glasses resting on a closed laptop beside an envelope" },
];

/** The shop's own pages, from its Instagram profile. */
export const WHATSAPP = { number: "055 857 9417", href: "https://wa.me/233558579417" };
export const SOCIALS: { network: "Instagram" | "Threads" | "WhatsApp"; handle: string; href: string; note: string }[] = [
  { network: "Instagram", handle: "@affordables__", href: "https://www.instagram.com/affordables__/", note: "New frames, offers and behind the scenes" },
  { network: "Instagram", handle: "@affordables__gh", href: "https://www.instagram.com/affordables__gh/", note: "Our second page" },
  { network: "Threads", handle: "@affordables__", href: "https://www.threads.com/@affordables__", note: "Short updates and conversations" },
  { network: "WhatsApp", handle: WHATSAPP.number, href: WHATSAPP.href, note: "Orders and enquiries" },
];

export const SITE_REVIEWS = [
  { title: "Easy to order from", author: "Test C.", date: "Oct 12, 2026", rating: 4, text: "Ordering was simple and the delivery updates were helpful.", helpful: 0, unhelpful: 0 },
];
