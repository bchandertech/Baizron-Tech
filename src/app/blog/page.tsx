import type { Metadata } from "next";
import { Footer } from "@/components/layout/site-footer";
import { Header } from "@/components/layout/site-header";
import shellStyles from "@/components/layout/site-shell.module.css";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import {
  getPublishedInsights,
  getInsightReadingMinutes,
  getVisibleInsights,
} from "@/content/insights";
import {
  isIndexableDeployment,
  isLocalPreview,
  siteIdentity,
} from "@/config/site";
import { defaultSocialImage } from "@/config/social-metadata";
import InsightsPage, { type InsightCardData } from "./insights-page";

export const dynamic = "force-static";

const isIndexable =
  isIndexableDeployment() && getPublishedInsights().length > 0;

export const metadata: Metadata = {
  title: "Technology Insights | AI, Web, SEO & Design | Baizron",
  description:
    "Explore practical insights on AI automation, web and app development, SEO, digital marketing, UI/UX design and branding.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Technology Insights | AI, Web, SEO & Design | Baizron",
    description:
      "Explore practical insights on AI automation, web and app development, SEO, digital marketing, UI/UX design and branding.",
    type: "website",
    siteName: siteIdentity.name,
    url: "/blog",
    images: [defaultSocialImage],
  },
  robots: {
    index: isIndexable,
    follow: isIndexable,
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Insights | AI, Web, SEO & Design | Baizron",
    description:
      "Explore practical insights on AI automation, web and app development, SEO, digital marketing, UI/UX design and branding.",
    images: [defaultSocialImage.url],
  },
};

export default function BlogPage() {
  const draftPreview = process.env.NODE_ENV === "development";
  const articles: InsightCardData[] = getVisibleInsights(draftPreview).map(
    (article) => ({
      slug: article.slug,
      categoryId: article.categoryId,
      category: article.category,
      title: article.title,
      excerpt: article.excerpt,
      tags: article.tags,
      searchTerms: article.searchTerms,
      visual: article.visual,
      featured: article.featured,
      status: article.status,
      publishedAt:
        article.status === "published" ? article.publishedAt : undefined,
      readingMinutes: getInsightReadingMinutes(article),
    }),
  );

  return (
    <>
      <a className={shellStyles.skipLink} href="#insights-main">
        Skip to content
      </a>
      <Header activePage="blog" />
      <InsightsPage articles={articles} draftPreview={draftPreview} />
      <WhatsAppWidget localPreview={isLocalPreview()} />
      <Footer />
    </>
  );
}
