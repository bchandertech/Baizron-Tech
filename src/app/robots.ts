import type { MetadataRoute } from "next";
import { isIndexableDeployment } from "@/config/site";

const isProductionDeployment = isIndexableDeployment();

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!isProductionDeployment) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://baizron.com/sitemap.xml",
  };
}
