import type { Metadata } from "next";
import { HomePage } from "@/components/sections/homepage";
import { defaultSocialImage } from "@/config/social-metadata";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "AI-Powered Technology & Digital Solutions | Baizron Technology",
  description:
    "Baizron Technology provides AI automation, web and app development, SEO, digital marketing, UI/UX design and branding for modern businesses.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI-Powered Technology & Digital Solutions | Baizron Technology",
    description:
      "Baizron Technology provides AI automation, web and app development, SEO, digital marketing, UI/UX design and branding for modern businesses.",
    type: "website",
    url: "/",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Powered Technology & Digital Solutions | Baizron Technology",
    description:
      "Baizron Technology provides AI automation, web and app development, SEO, digital marketing, UI/UX design and branding for modern businesses.",
    images: [defaultSocialImage.url],
  },
};

export default function Home() {
  const faqs = [
    [
      "What AI services does Baizron Technology offer?",
      "Services include AI integration, chatbot development, business automation, AI-powered applications, search optimization, and ongoing support.",
    ],
    [
      "Can you integrate AI into my existing website or software?",
      "AI APIs, assistants, smart search, and workflow automation can be integrated with existing websites and software where the systems support it.",
    ],
    [
      "How can AI automation help my business?",
      "Automation can reduce repetitive work such as routing enquiries, organizing information, drafting responses, and syncing approved updates between tools.",
    ],
    [
      "What is the difference between AI chatbots and AI agents?",
      "Chatbots focus on conversation and support handoff. Agents can use approved tools and workflows under defined permissions and human oversight.",
    ],
    [
      "How much does an AI integration or automation project cost?",
      "Cost depends on scope, integrations, data complexity, and ongoing usage. A clear estimate follows a review of your requirements.",
    ],
    [
      "How do you handle data privacy and AI security?",
      "Projects should use least-privilege access, protect credentials, and apply appropriate privacy settings and human approval controls.",
    ],
    [
      "What is the difference between SEO, GEO, and AEO?",
      "SEO supports discovery in traditional search, GEO focuses on visibility in generative search experiences, and AEO structures information for direct answers.",
    ],
    [
      "Do you provide ongoing AI maintenance and support?",
      "Maintenance and support can be scoped to cover reliability, integrations, quality checks, and planned improvements.",
    ],
    [
      "Who owns the developed software and project assets?",
      "Ownership and licensing are defined in the project agreement before development begins.",
    ],
    [
      "What web and app development services are available?",
      "Services can include responsive websites, custom web applications, e-commerce development, API integrations and ongoing website maintenance.",
    ],
    [
      "How can SEO and digital marketing support a business?",
      "Technical SEO, useful content, local search and digital marketing can improve discovery, relevance and conversion paths. Results depend on competition and other external factors.",
    ],
    [
      "Can you help with UI/UX design and branding?",
      "Services can include user journeys, wireframes, interface design, logo design, brand identity and consistent digital creative assets.",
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage />
    </>
  );
}
