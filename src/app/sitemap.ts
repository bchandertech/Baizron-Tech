import type { MetadataRoute } from "next";
import { getPublishedInsights } from "@/content/insights";
import { isIndexableDeployment } from "@/config/site";
import { serviceDetailPages } from "@/config/service-detail-pages";

const isProductionDeployment = isIndexableDeployment();

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionDeployment) {
    return [];
  }

  const publishedInsights = getPublishedInsights();
  const blogListing: MetadataRoute.Sitemap =
    publishedInsights.length > 0
      ? [
          {
            url: "https://baizron.com/blog",
            changeFrequency: "weekly",
            priority: 0.7,
          },
        ]
      : [];

  return [
    {
      url: "https://baizron.com",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://baizron.com/about",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://baizron.com/services",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://baizron.com/contact",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...serviceDetailPages.map(({ slug }) => ({
      url: `https://baizron.com/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogListing,
    {
      url: "https://baizron.com/privacy-policy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://baizron.com/terms-and-conditions",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...publishedInsights.map((article) => ({
      url: `https://baizron.com/blog/${article.slug}`,
      lastModified: article.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
