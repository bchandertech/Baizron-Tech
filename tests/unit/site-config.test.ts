import { describe, expect, it } from "@jest/globals";
import {
  getPendingSiteValues,
  siteConfig,
  type SiteValue,
} from "@/config/site";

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
});
