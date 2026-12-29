import { describe, expect, it } from "@jest/globals";
import {
  getPendingEnquiryEnvironment,
  isProductionBuild,
} from "@/config/production-readiness";

const completeEnvironment = {
  RESEND_API_KEY: "resend-key",
  RESEND_FROM_EMAIL: "verified@baizron.com",
  UPSTASH_REDIS_REST_URL: "https://redis.example",
  UPSTASH_REDIS_REST_TOKEN: "redis-token",
  ENQUIRY_RATE_LIMIT_SECRET: "0123456789abcdef0123456789abcdef",
};

function environment(
  overrides: Partial<NodeJS.ProcessEnv> = {},
): NodeJS.ProcessEnv {
  return { NODE_ENV: "test" as const, ...overrides };
}

describe("production readiness", () => {
  it("distinguishes production build invocations from explicit previews", () => {
    expect(isProductionBuild(environment({ DEPLOY_ENV: "production" }))).toBe(
      true,
    );
    expect(isProductionBuild(environment({ NODE_ENV: "production" }))).toBe(
      true,
    );
    expect(
      isProductionBuild(environment({ npm_lifecycle_event: "prebuild" })),
    ).toBe(true);
    expect(
      isProductionBuild(
        environment({ DEPLOY_ENV: "preview", NODE_ENV: "production" }),
      ),
    ).toBe(false);
    expect(
      isProductionBuild(
        environment({
          DEPLOY_ENV: "local-preview",
          npm_lifecycle_event: "prebuild",
        }),
      ),
    ).toBe(false);
    expect(isProductionBuild(environment({ DEPLOY_ENV: "preview" }))).toBe(
      false,
    );
  });

  it("accepts complete protected provider configuration", () => {
    expect(
      getPendingEnquiryEnvironment(environment(completeEnvironment)),
    ).toEqual([]);
  });

  it("reports all missing runtime values", () => {
    expect(getPendingEnquiryEnvironment(environment())).toEqual([
      "RESEND_API_KEY",
      "RESEND_FROM_EMAIL",
      "UPSTASH_REDIS_REST_URL",
      "UPSTASH_REDIS_REST_TOKEN",
      "ENQUIRY_RATE_LIMIT_SECRET",
    ]);
  });

  it.each([
    [
      "malformed sender",
      { ...completeEnvironment, RESEND_FROM_EMAIL: "not-an-email" },
      "RESEND_FROM_EMAIL (valid email address required)",
    ],
    [
      "non-HTTPS Redis endpoint",
      {
        ...completeEnvironment,
        UPSTASH_REDIS_REST_URL: "http://redis.example",
      },
      "UPSTASH_REDIS_REST_URL (HTTPS required)",
    ],
    [
      "malformed Redis endpoint",
      { ...completeEnvironment, UPSTASH_REDIS_REST_URL: "https:// bad url" },
      "UPSTASH_REDIS_REST_URL (valid URL required)",
    ],
    [
      "short rate-limit secret",
      { ...completeEnvironment, ENQUIRY_RATE_LIMIT_SECRET: "too-short" },
      "ENQUIRY_RATE_LIMIT_SECRET (minimum 32 characters required)",
    ],
  ])("rejects a %s", (_, environment, message) => {
    expect(
      getPendingEnquiryEnvironment(
        Object.assign({ NODE_ENV: "test" as const }, environment),
      ),
    ).toContain(message);
  });
});
