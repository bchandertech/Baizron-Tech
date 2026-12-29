/** @jest-environment node */

import { afterEach, beforeEach, describe, expect, it } from "@jest/globals";
import { getCloudflareContext } from "../../src/server/cloudflare-context";
import {
  EnquiryInfrastructureError,
  getRateLimitClientIdentity,
} from "@/server/enquiries";

jest.mock("../../src/server/cloudflare-context", () => ({
  getCloudflareContext: jest.fn(),
}));

const mockedGetCloudflareContext = jest.mocked(getCloudflareContext);

function makeRequest(headers: HeadersInit = {}): Request {
  return new Request("https://baizron.com/api/enquiry", { headers });
}

beforeEach(() => {
  mockedGetCloudflareContext.mockReturnValue({
    env: {},
  } as ReturnType<typeof getCloudflareContext>);
});

afterEach(() => {
  mockedGetCloudflareContext.mockReset();
});

describe("getRateLimitClientIdentity", () => {
  it("uses only the trusted Cloudflare address, ignoring forwarded headers", () => {
    const request = makeRequest({
      "cf-connecting-ip": "198.51.100.10",
      "x-real-ip": "203.0.113.20",
      "x-forwarded-for": "203.0.113.30, 203.0.113.31",
    });

    expect(
      getRateLimitClientIdentity(
        request,
        {
          nodeEnvironment: "production",
          deployEnvironment: undefined,
        },
        true,
      ),
    ).toBe("198.51.100.10");
  });

  it("accepts a valid IPv6 Cloudflare address", () => {
    expect(
      getRateLimitClientIdentity(
        makeRequest({ "cf-connecting-ip": "2001:db8::10" }),
        { nodeEnvironment: "production", deployEnvironment: undefined },
        true,
      ),
    ).toBe("2001:db8::10");
  });

  it.each([
    { label: "missing", address: undefined },
    { label: "malformed", address: "not-an-ip" },
    { label: "multiple", address: "198.51.100.10, 203.0.113.20" },
    { label: "cross-zone sentinel", address: "2a06:98c0:3600::103" },
  ])("rejects a $label Cloudflare address", ({ address }) => {
    const headers: Record<string, string> = {};
    if (address) {
      headers["cf-connecting-ip"] = address;
    }

    expect(
      getRateLimitClientIdentity(
        makeRequest(headers),
        {
          nodeEnvironment: "production",
          deployEnvironment: undefined,
        },
        true,
      ),
    ).toBeNull();
  });

  it("rejects requests marked as Worker subrequests", () => {
    const request = makeRequest({
      "cf-connecting-ip": "198.51.100.10",
      "cf-worker": "untrusted.example",
    });

    expect(
      getRateLimitClientIdentity(
        request,
        {
          nodeEnvironment: "production",
          deployEnvironment: undefined,
        },
        true,
      ),
    ).toBeNull();
  });

  it("uses one fixed identity in local development without reading headers", () => {
    mockedGetCloudflareContext.mockImplementation(() => {
      throw new Error("No Worker context");
    });

    expect(
      getRateLimitClientIdentity(
        makeRequest({
          "cf-connecting-ip": "198.51.100.10",
          "x-real-ip": "203.0.113.20",
        }),
        { nodeEnvironment: "development", deployEnvironment: undefined },
      ),
    ).toBe("local-preview");
    expect(mockedGetCloudflareContext).not.toHaveBeenCalled();
  });

  it("uses one fixed identity for a local preview without Worker context", () => {
    mockedGetCloudflareContext.mockImplementation(() => {
      throw new Error("No Worker context");
    });

    expect(
      getRateLimitClientIdentity(
        makeRequest({ "cf-connecting-ip": "198.51.100.10" }),
        { nodeEnvironment: "production", deployEnvironment: "local-preview" },
      ),
    ).toBe("local-preview");
  });

  it("fails closed when a production process has no Worker context", () => {
    mockedGetCloudflareContext.mockImplementation(() => {
      throw new Error("No Worker context");
    });

    expect(() =>
      getRateLimitClientIdentity(
        makeRequest({ "cf-connecting-ip": "198.51.100.10" }),
        { nodeEnvironment: "production", deployEnvironment: undefined },
      ),
    ).toThrow(EnquiryInfrastructureError);
  });
});
