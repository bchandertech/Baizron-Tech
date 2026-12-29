import { describe, expect, it, jest } from "@jest/globals";
import { isValidElement, type ReactNode } from "react";

type TermsPageModule = typeof import("@/app/terms-and-conditions/page");
type SitemapModule = typeof import("@/app/sitemap");
type RobotsModule = typeof import("@/app/robots");

type PublicationSnapshot = {
  metadata: TermsPageModule["metadata"];
  page: ReturnType<TermsPageModule["default"]>;
  sitemap: ReturnType<SitemapModule["default"]>;
  robots: ReturnType<RobotsModule["default"]>;
};

async function loadPublicationSnapshot(
  deployEnvironment: "preview" | "production",
): Promise<PublicationSnapshot> {
  const originalNodeEnvironment = process.env.NODE_ENV;
  const originalDeployEnvironment = process.env.DEPLOY_ENV;
  let snapshot: PublicationSnapshot | undefined;

  Reflect.set(process.env, "NODE_ENV", "production");
  process.env.DEPLOY_ENV = deployEnvironment;

  try {
    await jest.isolateModulesAsync(async () => {
      const termsPage = await import("../../src/app/terms-and-conditions/page");
      const sitemap = await import("../../src/app/sitemap");
      const robots = await import("../../src/app/robots");

      snapshot = {
        metadata: termsPage.metadata,
        page: termsPage.default(),
        sitemap: sitemap.default(),
        robots: robots.default(),
      };
    });
  } finally {
    if (originalNodeEnvironment === undefined) {
      Reflect.deleteProperty(process.env, "NODE_ENV");
    } else {
      Reflect.set(process.env, "NODE_ENV", originalNodeEnvironment);
    }

    if (originalDeployEnvironment === undefined) {
      delete process.env.DEPLOY_ENV;
    } else {
      process.env.DEPLOY_ENV = originalDeployEnvironment;
    }
  }

  if (!snapshot) {
    throw new Error("Terms publication snapshot was not created.");
  }

  return snapshot;
}

function collectTermsPageContent(node: ReactNode) {
  const text: string[] = [];
  const sectionIds: string[] = [];

  function visit(current: ReactNode) {
    if (Array.isArray(current)) {
      current.forEach(visit);
      return;
    }

    if (typeof current === "string" || typeof current === "number") {
      text.push(String(current));
      return;
    }

    if (isValidElement<{ children?: ReactNode; id?: unknown }>(current)) {
      if (
        typeof current.props.id === "string" &&
        current.props.id.startsWith("terms-section-")
      ) {
        sectionIds.push(current.props.id);
      }

      visit(current.props.children);
    }
  }

  visit(node);

  return { text: text.join(" "), sectionIds };
}

describe("Terms & Conditions publication", () => {
  it("publishes the approved page and includes it in production discovery", async () => {
    const snapshot = await loadPublicationSnapshot("production");
    const content = collectTermsPageContent(snapshot.page);
    const metadataText = [
      snapshot.metadata.title,
      snapshot.metadata.description,
      snapshot.metadata.openGraph?.title,
      snapshot.metadata.openGraph?.description,
      snapshot.metadata.twitter?.title,
      snapshot.metadata.twitter?.description,
    ]
      .filter(Boolean)
      .join(" ");

    expect(snapshot.metadata.robots).toMatchObject({
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    });
    expect(snapshot.sitemap).toContainEqual(
      expect.objectContaining({
        url: "https://baizron.com/terms-and-conditions",
      }),
    );
    expect(snapshot.robots.rules).toEqual({
      userAgent: "*",
      allow: "/",
    });
    expect(content.sectionIds).toHaveLength(21);
    expect(content.text).toContain("Effective date: December 29, 2026");
    expect(content.text).toContain("Terms and Conditions Generator");
    expect(content.text.toLowerCase()).not.toContain("draft");
    expect(content.text.toLowerCase()).not.toContain("review pending");
    expect(metadataText.toLowerCase()).not.toContain("draft");
    expect(isValidElement(snapshot.page)).toBe(true);
  });

  it("keeps Terms noindexed and out of discovery in preview", async () => {
    const snapshot = await loadPublicationSnapshot("preview");

    expect(snapshot.metadata.robots).toMatchObject({
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    });
    expect(snapshot.sitemap).toEqual([]);
    expect(snapshot.robots.rules).toEqual({
      userAgent: "*",
      disallow: "/",
    });
  });
});
