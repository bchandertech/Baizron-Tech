import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { isIndexableDeployment, siteIdentity } from "@/config/site";
import { defaultSocialImage } from "@/config/social-metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = new URL("https://baizron.com");
const isIndexable = isIndexableDeployment();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "AI Engineering & Automation | Baizron Technology",
  description:
    "Baizron Technology provides AI engineering, business automation, web and software development, SEO, digital marketing and design services for businesses in India and worldwide.",
  metadataBase: siteUrl,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI Engineering & Automation | Baizron Technology",
    description:
      "Baizron Technology provides AI engineering, business automation, web and software development, SEO, digital marketing and design services for businesses in India and worldwide.",
    type: "website",
    siteName: siteIdentity.name,
    url: siteUrl,
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engineering & Automation | Baizron Technology",
    description:
      "Baizron Technology provides AI engineering, business automation, web and software development, SEO, digital marketing and design services for businesses in India and worldwide.",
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        name: siteIdentity.name,
        url: siteUrl.href,
        description: siteIdentity.positioning,
        areaServed: ["India", "Worldwide"],
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}images/logo/baizron-technology-logo.svg`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        url: siteUrl.href,
        name: siteIdentity.name,
        description: siteIdentity.positioning,
        publisher: {
          "@id": `${siteUrl}#organization`,
        },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html className={inter.variable} lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
