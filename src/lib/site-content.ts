import type { SiteLink } from "@/lib/site-nav";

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
  {"question": "What are the different types of prescription lenses available?", "answer": "We offer several types of prescription lenses to suit different vision needs: single vision lenses (for one visual distance), bifocal lenses (with two distinct viewing areas for near and far vision), and progressive lenses (multifocal lenses without visible lines, providing smooth transition between different visual distances). The right type depends on your specific prescription and lifestyle needs.", "category": "Lenses", "article": "test-article-eyehealth"},
  {"question": "What's the difference between progressive and bifocal lenses?", "answer": "Bifocal lenses have two distinct areas with a visible line separating them - typically the upper portion for distance viewing and the lower portion for near vision. Progressive lenses provide correction for near, intermediate, and distance vision without visible lines, offering a more gradual transition between the different prescriptions. Progressive lenses typically look more aesthetically pleasing but may require an adjustment period.", "category": "Lenses", "article": "test-article-eyehealth"},
  {"question": "How do I understand eyeglass frame measurements?", "answer": "Frame measurements are typically represented by three numbers, such as 52-18-140. The first number (52) represents the lens width in millimeters. The second number (18) indicates the bridge width, or the distance between the lenses. The third number (140) shows the temple length, measuring from the hinge to the tip that goes behind your ear. Finding frames with measurements that complement your face size is key to comfortable, properly fitting eyewear.", "category": "Frames", "article": "test-article-fitguide"},
  {"question": "How do I choose frames that match my face shape?", "answer": "Different frame styles complement different face shapes. For round faces, angular or rectangular frames add definition. For square faces, rounded-sm frames soften angles. Oval faces can wear most styles. Heart-shaped faces look great with frames wider at the bottom or rimless styles. Diamond faces suit cat-eye or oval frames. The key is to create balance by choosing frames that contrast with your face shape.", "category": "Frames", "article": "test-article-caretips"},
  {"question": "Why are some lenses thicker than others?", "answer": "Lens thickness depends primarily on three factors: your prescription strength, the lens material/index, and the frame size/shape. Stronger prescriptions (especially for nearsightedness) naturally require thicker lenses. Higher-index materials can create thinner lenses for the same prescription. Larger frames or frames with edges far from the center will result in thicker edges for minus prescriptions. We offer various lens indexes from 1.50 to 1.74 to accommodate different prescription strengths.", "category": "Lenses", "article": "test-article-lensguide"},
  {"question": "What are high-index lenses and who should use them?", "answer": "High-index lenses are made from materials that bend light more efficiently, allowing them to be thinner and lighter than standard lenses with the same prescription. They're recommended for moderate to strong prescriptions (typically +/-2.50 and above). While they cost more than standard lenses, high-index lenses provide better aesthetics, reduced weight for comfort, and less visual distortion at the edges. We offer indexes of 1.61, 1.67, and 1.74 for increasingly stronger prescriptions.", "category": "Lenses", "article": "test-article-lensguide"},
  {"question": "Do I need blue light filtering lenses?", "answer": "Blue light filtering lenses may be beneficial if you spend significant time looking at digital screens. They filter a portion of the blue light emitted by screens, which may help reduce digital eye strain and potentially improve sleep patterns. Consider blue light filtering if you experience eye fatigue, have trouble sleeping after screen use, or spend more than 4 hours daily with digital devices. We offer this as an optional coating on all lens types.", "category": "Lenses", "article": "test-article-faceshape"},
  {"question": "How can I reduce eye strain when using digital devices?", "answer": "To reduce digital eye strain, follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Additionally, position your screen at arm's length and slightly below eye level, adjust screen brightness to match your surroundings, use proper lighting to minimize glare, and consider blue light filtering lenses. It's also important to maintain proper hydration and remember to blink regularly, as screen use can reduce blinking and cause dry eyes.", "category": "General", "article": "test-article-faceshape"},
  {"question": "What's the best way to clean my glasses?", "answer": "The best way to clean your glasses is to first rinse them under lukewarm water to remove debris, then apply a drop of mild dish soap to your fingertips and gently clean all surfaces of the lenses and frames. Rinse thoroughly to remove all soap, then dry with a clean, lint-free cloth (microfiber is ideal). Avoid dry-cleaning your lenses, using household cleaners, hot water, paper products, or tissues, all of which can damage your lenses or their coatings.", "category": "Care", "article": "test-article-framesize"},
  {"question": "Can scratched lenses be repaired?", "answer": "Unfortunately, once lenses are scratched, they cannot be truly repaired. Minor surface scratches might be temporarily less visible using commercial products containing wax or polish, but these are only cosmetic fixes. For significant scratches that affect vision, lens replacement is necessary. To prevent scratches, always store glasses in a hard case when not wearing them, clean them properly, and avoid placing them lens-down on any surface.", "category": "Care", "article": "test-article-framesize"},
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
  text: string;
  points: string[];
};

export const ARTICLE_IMAGE = { src: "/site-assets/a822c49f48ee2973.png", width: 1200, height: 400 };

export const ARTICLE_CATEGORIES: { key: string; label: string }[] = [
  { key: "eyehealth", label: "Eye Health" },
  { key: "fitguide", label: "Fit Guides" },
  { key: "lensguide", label: "Lens Guides" },
  { key: "caretips", label: "Care & Maintenance" },
  { key: "faceshape", label: "Face Shape Guides" },
  { key: "framesize", label: "Frame Size Information" },
  { key: "framematerial", label: "Frame Materials" },
];

function seeded(key: string, to: SiteLink["to"], tags: string[] = []): Article {
  const title = `Test Article ${key.charAt(0).toUpperCase()}${key.slice(1)}`;
  return { slug: `test-article-${key}`, to, title, summary: `A short test article about ${key}.`, category: key, date: "October 12, 2026", shortDate: "Oct 12, 2026", tags, text: "This is seeded test content.", points: ["First point", "Second point"] };
}

export const ARTICLES: Article[] = [
  { slug: "test-article-search-laravel", to: "/resources/test-article-search-laravel", title: "Laravel Search Test Article", summary: "Seeded article for trying the article search with the word Laravel.", category: "caretips", date: "October 14, 2026", shortDate: "Oct 14, 2026", tags: [], text: "This seeded article mentions Laravel so a search for it has one match.", points: [] },
  seeded("fitguide", "/resources/test-article-fitguide"),
  seeded("lensguide", "/resources/test-article-lensguide", ["Test Blue Light"]),
  seeded("caretips", "/resources/test-article-caretips"),
  seeded("eyehealth", "/resources/test-article-eyehealth", ["Test Blue Light", "Test Screen Time"]),
  seeded("framesize", "/resources/test-article-framesize"),
  seeded("framematerial", "/resources/test-article-framematerial"),
  seeded("faceshape", "/resources/test-article-faceshape"),
];

export function getArticle(slug: string): Article {
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}

export function articleCategoryLabel(key: string): string {
  return ARTICLE_CATEGORIES.find((category) => category.key === key)?.label ?? key;
}

/** Articles in one category ("all" for every category) whose title, summary or text contains the search text. */
export function filterArticles(category: string, text: string): Article[] {
  const needle = text.trim().toLowerCase();
  return ARTICLES.filter((article) => (category === "all" || article.category === category) && (needle === "" || `${article.title} ${article.summary} ${article.text}`.toLowerCase().includes(needle)));
}

/** Other articles in the same category. */
export function relatedArticles(article: Article): Article[] {
  return ARTICLES.filter((other) => other.category === article.category && other.slug !== article.slug);
}

export type Guide = { slug: string; to: SiteLink["to"]; title: string; summary: string };

export const GUIDES: Guide[] = [
  { slug: "using-your-account", to: "/guides/using-your-account", title: "Using your account", summary: "Everything a buyer needs: signing in, placing and paying for an order, following it, invoices, your addresses, your wishlist and closing your account." },
  { slug: "mail-setup-on-your-device", to: "/guides/mail-setup-on-your-device", title: "Set up your shop e-mail on your device", summary: "How to add your shop e-mail account to Android, iPhone and iPad, Outlook, Apple Mail, Thunderbird, or use it in a browser." },
];

export const SITE_REVIEWS = [
  { title: "Easy to order from", author: "Test C.", date: "Oct 12, 2026", rating: 4, text: "Ordering was simple and the delivery updates were helpful.", helpful: 0, unhelpful: 0 },
];
