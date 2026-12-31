import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/sections/service-detail-page";
import {
  getServiceDetailPage,
  serviceDetailPages,
} from "@/config/service-detail-pages";
import { isIndexableDeployment, siteIdentity } from "@/config/site";
import { defaultSocialImage } from "@/config/social-metadata";

export const dynamicParams = false;
export const dynamic = "force-static";

type RouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceDetailPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServiceDetailPage(slug);
  if (!page) return { title: "Service not found" };

  const isIndexable = isIndexableDeployment();
  const canonical = `/services/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      type: "website",
      siteName: siteIdentity.name,
      url: canonical,
      images: [defaultSocialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [defaultSocialImage.url],
    },
    robots: {
      index: isIndexable,
      follow: isIndexable,
      googleBot: {
        index: isIndexable,
        follow: isIndexable,
      },
    },
  };
}

export default async function ServiceDetailRoute({ params }: RouteProps) {
  const { slug } = await params;
  const page = getServiceDetailPage(slug);
  if (!page) notFound();

  const canonical = `https://baizron.com/services/${page.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: page.schemaName,
        description: page.schemaDescription,
        url: canonical,
        provider: { "@id": "https://baizron.com/#organization" },
        areaServed: ["India", "Worldwide"],
        serviceType: page.schemaType,
        mainEntityOfPage: { "@id": `${canonical}#webpage` },
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: { "@id": "https://baizron.com/#website" },
        about: { "@id": `${canonical}#service` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://baizron.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://baizron.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.schemaName,
            item: canonical,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: page.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ServiceDetailPage page={page} />
    </>
  );
}
