import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/about-page";
import { defaultSocialImage } from "@/config/social-metadata";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About Us - Baizron Technology",
  description:
    "Learn about Baizron Technology's AI-first engineering, business automation, responsible AI practices, and professional expertise.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us - Baizron Technology",
    description:
      "Learn about Baizron Technology's AI-first engineering, business automation, responsible AI practices, and professional expertise.",
    type: "website",
    siteName: "Baizron Technology",
    url: "/about",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us - Baizron Technology",
    description:
      "Learn about Baizron Technology's AI-first engineering, business automation, responsible AI practices, and professional expertise.",
    images: [defaultSocialImage.url],
  },
};

export default function About() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://baizron.com/about#aboutpage",
    url: "https://baizron.com/about",
    name: "About Baizron Technology",
    description:
      "Baizron Technology combines AI engineering, software development, search optimization, digital marketing and creative design expertise.",
    isPartOf: {
      "@id": "https://baizron.com/#website",
    },
    about: {
      "@id": "https://baizron.com/#organization",
    },
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c"),
        }}
      />
      <AboutPage />
    </>
  );
}
