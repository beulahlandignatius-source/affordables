import { describe, expect, it } from "vitest";
import { ARTICLES, FAQS, filterArticles, filterFaqs, getArticle, relatedArticles } from "@/lib/site-content";

describe("FAQ filtering", () => {
  it("shows every question under All", () => {
    expect(filterFaqs("all", "")).toHaveLength(FAQS.length);
  });
  it("shows only the questions of one topic, as the source site does", () => {
    expect(filterFaqs("Lenses", "")).toHaveLength(5);
    expect(filterFaqs("Frames", "")).toHaveLength(2);
    expect(filterFaqs("Care", "")).toHaveLength(2);
    expect(filterFaqs("General", "")).toHaveLength(1);
    expect(filterFaqs("Shipping", "")).toHaveLength(0);
  });
  it("searches questions and answers without caring about case", () => {
    expect(filterFaqs("all", "SCRATCHED").map((faq) => faq.question)).toContain("Can scratched lenses be repaired?");
    expect(filterFaqs("Frames", "scratched")).toHaveLength(0);
  });
});

describe("Resource articles", () => {
  it("filters by category and search text", () => {
    expect(filterArticles("all", "")).toHaveLength(ARTICLES.length);
    expect(filterArticles("caretips", "").map((article) => article.slug)).toEqual(["test-article-search-laravel", "test-article-caretips"]);
    expect(filterArticles("all", "laravel").map((article) => article.slug)).toEqual(["test-article-search-laravel"]);
  });
  it("relates articles of the same category only", () => {
    expect(relatedArticles(getArticle("test-article-caretips")).map((article) => article.slug)).toEqual(["test-article-search-laravel"]);
    expect(relatedArticles(getArticle("test-article-eyehealth"))).toHaveLength(0);
  });
});
