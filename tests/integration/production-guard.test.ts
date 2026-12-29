import { spawnSync } from "node:child_process";
import process from "node:process";
import { describe, expect, it } from "@jest/globals";

function runPendingGuard(deployEnvironment: string) {
  return spawnSync(
    process.execPath,
    ["--import", "tsx", "scripts/check-pending.mjs"],
    {
      cwd: process.cwd(),
      encoding: "utf8",
      env: {
        ...process.env,
        DEPLOY_ENV: deployEnvironment,
        NEXT_PUBLIC_BUSINESS_EMAIL: "",
        NEXT_PUBLIC_BUSINESS_EMAIL_VERIFIED: "",
        NEXT_PUBLIC_WHATSAPP_VERIFIED: "false",
        RESEND_API_KEY: "",
        RESEND_FROM_EMAIL: "",
        UPSTASH_REDIS_REST_URL: "",
        UPSTASH_REDIS_REST_TOKEN: "",
        ENQUIRY_RATE_LIMIT_SECRET: "",
      },
    },
  );
}

describe("production pending-value guard", () => {
  it("allows preview builds while owner values are pending", () => {
    const result = runPendingGuard("preview");

    expect(result.status).toBe(0);
    expect(result.stdout).toContain("skipped outside production");
  });

  it("blocks production builds until required values are confirmed", () => {
    const result = runPendingGuard("production");

    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Production build blocked");
    for (const requiredValue of [
      "email",
      "RESEND_API_KEY",
      "RESEND_FROM_EMAIL",
      "UPSTASH_REDIS_REST_URL",
      "UPSTASH_REDIS_REST_TOKEN",
      "ENQUIRY_RATE_LIMIT_SECRET",
    ]) {
      expect(result.stderr).toContain(requiredValue);
    }
    expect(result.stderr).not.toContain("phone");
    expect(result.stderr).not.toContain("heroContentApproval");
  });
});
