import { describe, expect, it, jest } from "@jest/globals";

jest.mock("next/font/google", () => ({
  Inter: () => ({ variable: "--font-inter" }),
}));

import { metadata, viewport } from "@/app/layout";

describe("site metadata", () => {
  it("provides canonical, social, and responsive metadata", () => {
    expect(metadata).toMatchObject({
      title: "AI Engineering & Automation | Baizron Technology",
      metadataBase: new URL("https://baizron.com"),
      alternates: { canonical: "/" },
      openGraph: {
        type: "website",
        siteName: "Baizron Technology",
        url: new URL("https://baizron.com"),
        images: [
          {
            url: "https://baizron.com/images/baizron-technology-social-share.png",
          },
        ],
      },
      twitter: { card: "summary_large_image" },
    });
    expect(viewport).toEqual({ width: "device-width", initialScale: 1 });
  });

  it("marks non-production metadata as non-indexable", () => {
    expect(metadata.robots).toMatchObject({
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    });
  });
});
