import type { Metadata } from "next";
import { ServicesPage } from "@/components/sections/services-page";
import { defaultSocialImage } from "@/config/social-metadata";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "AI, Web, SEO & Design Services | Baizron Technology",
  description:
    "Explore AI automation, web and app development, SEO, digital marketing, UI/UX design, branding and ongoing support for modern businesses.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "AI, Web, SEO & Design Services | Baizron Technology",
    description:
      "Explore AI automation, web and app development, SEO, digital marketing, UI/UX design, branding and ongoing support for modern businesses.",
    type: "website",
    siteName: "Baizron Technology",
    url: "/services",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI, Web, SEO & Design Services | Baizron Technology",
    description:
      "Explore AI automation, web and app development, SEO, digital marketing, UI/UX design, branding and ongoing support for modern businesses.",
    images: [defaultSocialImage.url],
  },
};

export default function Services() {
  const faqs = [
    [
      "How is project pricing determined?",
      "Pricing depends on requirements, scope, integrations and delivery needs. The project scope and estimate are discussed before implementation.",
    ],
    [
      "How long does a project take?",
      "Timelines depend on the agreed scope, integrations and review needs. They are discussed as part of project planning.",
    ],
    [
      "Who owns the project deliverables?",
      "Ownership, deliverables, access and relevant third-party terms are clarified during project scoping.",
    ],
    [
      "Can you maintain our website or AI workflow?",
      "Website maintenance can be scoped after launch. AI maintenance and support are discovery-stage offerings.",
    ],
    [
      "Can AI be integrated with our existing systems?",
      "Integration feasibility is assessed against your applications, APIs, data sources, security requirements and operational process.",
    ],
    [
      "Are AI agents available for production?",
      "AI Agent Development is currently a discovery or pilot offering unless a specific production scope is approved.",
    ],
    [
      "Do you guarantee search rankings?",
      "No. SEO focuses on technical quality and useful content; rankings also depend on competition and other factors outside a provider's control.",
    ],
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://baizron.com/services#ai-service",
        name: "AI & Automation",
        description:
          "AI integration, chatbot development, business automation and AI-powered applications with human oversight.",
        provider: {
          "@id": "https://baizron.com/#organization",
        },
        areaServed: ["India", "Worldwide"],
        serviceType: "AI Engineering & Automation",
      },
      {
        "@type": "Service",
        "@id": "https://baizron.com/services#software-service",
        name: "Web & App Development",
        description:
          "Responsive websites, web applications, e-commerce, APIs and ongoing website maintenance.",
        provider: {
          "@id": "https://baizron.com/#organization",
        },
        areaServed: ["India", "Worldwide"],
        serviceType: "Web and Software Development",
      },
      {
        "@type": "Service",
        "@id": "https://baizron.com/services#search-service",
        name: "SEO & Digital Marketing",
        description:
          "Technical SEO, local SEO, on-page optimization, digital marketing, AEO and GEO services.",
        provider: {
          "@id": "https://baizron.com/#organization",
        },
        areaServed: ["India", "Worldwide"],
        serviceType: "SEO and Digital Marketing",
      },
      {
        "@type": "Service",
        "@id": "https://baizron.com/services#design-service",
        name: "Design & Branding",
        description:
          "UI/UX design, graphic design, logo design and brand identity services.",
        provider: {
          "@id": "https://baizron.com/#organization",
        },
        areaServed: ["India", "Worldwide"],
        serviceType: "UI/UX and Brand Design",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ServicesPage />
    </>
  );
}
