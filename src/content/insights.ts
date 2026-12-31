import { authorityArticles } from "./authority-articles";
import type { InsightCategoryId } from "./insight-categories";

type InsightSection = Readonly<{
  heading: string;
  paragraphs: readonly string[];
}>;
type InsightLink = Readonly<{ title: string; href: string }>;
type InsightSource = Readonly<{ title: string; url: string }>;
type InsightFaq = Readonly<{ question: string; answer: string }>;

type InsightArticleBase = Readonly<{
  slug: string;
  categoryId: InsightCategoryId;
  category: string;
  title: string;
  excerpt: string;
  socialImage?: string;
  author: "Baizron Technology";
  tags: readonly string[];
  searchTerms: readonly string[];
  visual: "agents" | "automation" | "web" | "seo" | "geo" | "design";
  featured?: boolean;
  keyTakeaways?: readonly string[];
  sections: readonly InsightSection[];
  faqs?: readonly InsightFaq[];
  sources?: readonly InsightSource[];
  relatedServiceLinks?: readonly InsightLink[];
  relatedArticleLinks?: readonly InsightLink[];
  cta?: Readonly<{
    heading: string;
    text: string;
    href: string;
    label: string;
  }>;
}>;

export type DraftInsightArticle = InsightArticleBase &
  Readonly<{ status: "draft"; publishedAt?: never }>;
export type PublishedInsightArticle = InsightArticleBase &
  Readonly<{ status: "published"; publishedAt: string }>;
export type InsightArticle = DraftInsightArticle | PublishedInsightArticle;

const geoDraft: DraftInsightArticle = {
  slug: "geo-structure-for-ai-search",
  categoryId: "seo-geo",
  category: "SEO & Digital Growth",
  title: "GEO: Make Expertise Easier for AI Search to Understand",
  excerpt:
    "Generative Engine Optimization begins with clear, trustworthy source material. Structure your expertise so people and emerging answer systems can interpret it accurately.",
  author: "Baizron Technology",
  tags: ["GEO", "AEO", "AI search"],
  searchTerms: [
    "generative engine optimization",
    "answer engine optimization",
    "digital marketing",
    "search intelligence",
  ],
  visual: "geo",
  status: "draft",
  sections: [
    {
      heading: "Start with the source, not the acronym",
      paragraphs: [
        "Generative Engine Optimization is often discussed as a new channel, but the practical work starts with the information an organization publishes. If a service description is vague, claims are unsupported or important qualifications are missing, a new format cannot make that information dependable.",
        "Begin by identifying the questions customers ask and the evidence that can answer them. Describe what a service includes, who it is for, what it does not promise and how someone can take a sensible next step.",
      ],
    },
    {
      heading: "Give every idea a clear structure",
      paragraphs: [
        "Use descriptive titles, direct introductions and headings that reflect the questions a section answers. Define specialized terms when they first appear. Keep related details together and distinguish a confirmed fact from an opinion, proposal or example.",
        "Structured data can clarify information already present on a page, but it is not a substitute for that information. Mark up only content that is visible and accurate.",
      ],
    },
    {
      heading: "Support claims and maintain the record",
      paragraphs: [
        "A trustworthy answer needs more than a confident tone. Cite primary sources for external claims, identify the organization responsible for the material and make important details verifiable.",
        "Maintain a simple editorial process for review, corrections and retirement. When a statement is no longer supported, correct it clearly or remove it.",
      ],
    },
    {
      heading: "Measure what you can verify",
      paragraphs: [
        "AI-powered search experiences do not all expose the same reporting, and a mention in an answer is not a stable ranking position. Separate observable signals from estimates.",
        "For a durable strategy, improve accurate pages, accessible site structure, useful expertise and a clear customer journey.",
      ],
    },
  ],
};

export const insightArticles: readonly InsightArticle[] = [
  geoDraft,
  ...authorityArticles,
];

export function getPublishedInsights(): PublishedInsightArticle[] {
  return insightArticles
    .filter(
      (article): article is PublishedInsightArticle =>
        article.status === "published",
    )
    .sort(
      (first, second) =>
        new Date(second.publishedAt).getTime() -
        new Date(first.publishedAt).getTime(),
    );
}
export function getVisibleInsights(includeDrafts: boolean): InsightArticle[] {
  return includeDrafts ? [...insightArticles] : getPublishedInsights();
}
export function getInsightBySlug(
  slug: string,
  includeDrafts: boolean,
): InsightArticle | undefined {
  return getVisibleInsights(includeDrafts).find(
    (article) => article.slug === slug,
  );
}
export function getInsightReadingMinutes(article: InsightArticle): number {
  const text = [
    article.title,
    article.excerpt,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].join(" ");
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 220));
}
