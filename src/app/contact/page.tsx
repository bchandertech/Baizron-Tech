import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/contact-page";
import { siteChannels, siteConfig, siteIdentity } from "@/config/site";
import { defaultSocialImage } from "@/config/social-metadata";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contact Baizron Technology | Let's Discuss Your Project",
  description:
    "Connect with Baizron Technology to discuss AI automation, software development, SEO, digital marketing and design solutions for your business.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Baizron Technology | Let's Discuss Your Project",
    description:
      "Discuss AI automation, software development, SEO, digital marketing and design solutions with our team.",
    type: "website",
    siteName: siteIdentity.name,
    url: "/contact",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Baizron Technology | Let's Discuss Your Project",
    description:
      "Discuss AI automation, software development, SEO, digital marketing and design solutions with our team.",
    images: [defaultSocialImage.url],
  },
};

export default function Contact() {
  const phone = siteChannels.publicContactVisibility.phone
    ? siteConfig.phone.value
    : undefined;
  const email = siteChannels.publicContactVisibility.email
    ? siteConfig.email.value
    : undefined;
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://baizron.com/contact#contactpage",
    name: "Contact Baizron Technology",
    url: "https://baizron.com/contact",
    isPartOf: {
      "@id": "https://baizron.com/#website",
    },
    about: {
      "@id": "https://baizron.com/#organization",
    },
    inLanguage: "en",
    ...(phone || email
      ? {
          mainEntity: {
            "@type": "Organization",
            "@id": "https://baizron.com/#organization",
            name: siteIdentity.name,
            ...(phone ? { telephone: phone } : {}),
            ...(email ? { email } : {}),
          },
        }
      : {}),
  };
  const faqs = [
    [
      "Is the initial consultation free?",
      "The scope and format of an initial discussion can be confirmed when you contact us. No purchase commitment is required to share an enquiry.",
    ],
    [
      "How soon will I receive a response?",
      "We aim to respond to project enquiries within one business day. Timing may vary based on enquiry volume and team availability.",
    ],
    [
      "What information should I share about my project?",
      "Share your business goal, target users, existing systems, required services, expected scope and any relevant timing. Please avoid sending passwords or confidential records in the initial message.",
    ],
    [
      "Do you work with international clients?",
      "Yes. We support remote collaboration with businesses in India and worldwide.",
    ],
    [
      "Can you work with my existing website or software?",
      "Yes, where a technical review confirms compatibility. We can assess your existing website or software and discuss appropriate improvements or integrations.",
    ],
    [
      "Will my project information remain confidential?",
      "We handle project details according to our Privacy Policy. Confidentiality obligations for formal work should be confirmed through the agreed proposal or contract.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ContactPage />
    </>
  );
}
