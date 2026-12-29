import { describe, expect, it } from "@jest/globals";
import {
  getConfirmedValue,
  getPendingSiteValues,
  getServiceReadinessLabel,
  isIndexableDeployment,
  isLocalPreview,
  siteConfig,
  type SiteValue,
} from "@/config/site";

function environment(
  overrides: Partial<NodeJS.ProcessEnv> = {},
): NodeJS.ProcessEnv {
  return { NODE_ENV: "test", ...overrides };
}

describe("site configuration", () => {
  it("keeps owner-approved values confirmed", () => {
    expect(siteConfig.phone.status).toBe("confirmed");
    expect(siteConfig.heroContentApproval.status).toBe("confirmed");
    expect(siteConfig.demoList).toEqual({
      value: [],
      status: "confirmed",
    });
  });

  it("lists pending and confirmed-but-empty values for the production guard", () => {
    const configuration = {
      pending: { value: null, status: "pending" },
      confirmed: { value: "ready", status: "confirmed" },
      empty: { value: null, status: "confirmed" },
    } satisfies Readonly<Record<string, SiteValue<unknown>>>;

    expect(getPendingSiteValues(configuration)).toEqual(["pending", "empty"]);
    expect(getPendingSiteValues()).toEqual(
      siteConfig.email.status === "pending" ? ["email"] : [],
    );
  });

  it("only exposes confirmed values and labels every service readiness state", () => {
    expect(getConfirmedValue({ value: "approved", status: "confirmed" })).toBe(
      "approved",
    );
    expect(
      getConfirmedValue({ value: "pending", status: "pending" }),
    ).toBeNull();
    expect(getServiceReadinessLabel("approved-ready")).toBe(
      "APPROVED · DELIVERY-READY",
    );
    expect(getServiceReadinessLabel("approved-discovery")).toBe(
      "APPROVED · DISCOVERY / PILOT",
    );
    expect(getServiceReadinessLabel("planned")).toBe("PLANNED");
    expect(getServiceReadinessLabel("hidden")).toBe("HIDDEN");
  });

  it("recognizes local preview and indexability only for the intended deployment", () => {
    expect(isLocalPreview(environment({ NODE_ENV: "development" }))).toBe(true);
    expect(
      isLocalPreview(
        environment({
          DEPLOY_ENV: "local-preview",
          NEXT_PUBLIC_LOCAL_PREVIEW: "true",
        }),
      ),
    ).toBe(true);
    expect(
      isLocalPreview(
        environment({
          DEPLOY_ENV: "local-preview",
          NEXT_PUBLIC_LOCAL_PREVIEW: "false",
        }),
      ),
    ).toBe(false);
    expect(isLocalPreview(environment({ DEPLOY_ENV: "preview" }))).toBe(false);

    expect(
      isIndexableDeployment(
        environment({
          NODE_ENV: "production",
          DEPLOY_ENV: "production",
        }),
      ),
    ).toBe(true);
    expect(
      isIndexableDeployment(environment({ NODE_ENV: "development" })),
    ).toBe(false);
    expect(
      isIndexableDeployment(
        environment({
          NODE_ENV: "production",
          DEPLOY_ENV: "preview",
        }),
      ),
    ).toBe(false);
    expect(
      isIndexableDeployment(
        environment({
          NODE_ENV: "production",
          DEPLOY_ENV: "local-preview",
        }),
      ),
    ).toBe(false);
  });
});
