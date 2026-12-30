import { afterEach, describe, expect, it, jest } from "@jest/globals";

type Deployment = {
  nodeEnv: string;
  deployEnv?: string;
};

const originalNodeEnv = process.env.NODE_ENV;
const originalDeployEnv = process.env.DEPLOY_ENV;

async function evaluateSeoRoutes(deployment: Deployment) {
  Reflect.set(process.env, "NODE_ENV", deployment.nodeEnv);
  if (deployment.deployEnv === undefined) {
    delete process.env.DEPLOY_ENV;
  } else {
    process.env.DEPLOY_ENV = deployment.deployEnv;
  }

  let robots!: typeof import("@/app/robots").default;
  let sitemap!: typeof import("@/app/sitemap").default;
  await jest.isolateModulesAsync(async () => {
    robots = (await import("@/app/robots")).default;
    sitemap = (await import("@/app/sitemap")).default;
  });

  return { robots: robots(), sitemap: sitemap() };
}

afterEach(() => {
  if (originalNodeEnv === undefined)
    Reflect.deleteProperty(process.env, "NODE_ENV");
  else Reflect.set(process.env, "NODE_ENV", originalNodeEnv);
  if (originalDeployEnv === undefined)
    Reflect.deleteProperty(process.env, "DEPLOY_ENV");
  else process.env.DEPLOY_ENV = originalDeployEnv;
});

describe("SEO routes", () => {
  it.each([
    ["preview", { nodeEnv: "production", deployEnv: "preview" }],
    ["local preview", { nodeEnv: "production", deployEnv: "local-preview" }],
    ["development", { nodeEnv: "development" }],
  ])("blocks indexing for %s deployments", async (_, deployment) => {
    const result = await evaluateSeoRoutes(deployment);

    expect(result.robots).toEqual({
      rules: { userAgent: "*", disallow: "/" },
    });
    expect(result.sitemap).toEqual([]);
  });

  it("publishes canonical site URLs only for production", async () => {
    const result = await evaluateSeoRoutes({
      nodeEnv: "production",
      deployEnv: "production",
    });

    expect(result.robots).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://baizron.com/sitemap.xml",
    });
    expect(result.sitemap.map(({ url }) => url)).toEqual([
      "https://baizron.com",
      "https://baizron.com/about",
      "https://baizron.com/services",
      "https://baizron.com/contact",
      "https://baizron.com/services/ai-business-automation",
      "https://baizron.com/services/ai-integration",
      "https://baizron.com/services/custom-website-development",
      "https://baizron.com/services/web-application-development",
      "https://baizron.com/services/seo-services",
      "https://baizron.com/services/digital-marketing",
      "https://baizron.com/services/ui-ux-design",
      "https://baizron.com/services/graphic-design-branding",
      "https://baizron.com/privacy-policy",
      "https://baizron.com/terms-and-conditions",
    ]);
    expect(
      result.sitemap.every(({ url }) => url.startsWith("https://baizron.com")),
    ).toBe(true);
  });
});
