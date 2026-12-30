/** @jest-environment node */

import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals";
import { randomUUID } from "node:crypto";
import type { EnquirySubmission } from "@/server/enquiries";

type CloudflareContextGetter =
  typeof import("../../src/server/cloudflare-context").getCloudflareContext;

jest.mock("../../src/server/cloudflare-context", () => ({
  getCloudflareContext: jest.fn(() => ({ env: {} })),
}));

let enquiryServer: typeof import("@/server/enquiries");
let enquirySiteConfig: typeof import("@/config/site").siteConfig;
let enquiryHttp: typeof import("@/server/enquiry-http");
let mockedCloudflareContext: jest.MockedFunction<CloudflareContextGetter>;
function processEnquiry(request: Request, enquiry: EnquirySubmission) {
  return enquiryServer.processEnquiry(request, enquiry, {
    bindings: process.env,
    clientIp: request.headers.get("cf-connecting-ip") ?? undefined,
  });
}
const variableNames = [
  "NODE_ENV",
  "DEPLOY_ENV",
  "RESEND_API_KEY",
  "RESEND_FROM_EMAIL",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "ENQUIRY_RATE_LIMIT_SECRET",
] as const;
const originalEnvironment = Object.fromEntries(
  variableNames.map((name) => [name, process.env[name]]),
);
let originalEmailValue: string;
let originalEmailStatus: typeof enquirySiteConfig.email.status;
const rateLimitSecret = "enquiry-test-secret-that-is-at-least-32-chars";

function useCompleteLocalRuntime() {
  Reflect.set(process.env, "NODE_ENV", "production");
  process.env.DEPLOY_ENV = "local-preview";
  process.env.RESEND_API_KEY = "test-resend-key";
  process.env.RESEND_FROM_EMAIL = "verified@baizron.com";
  process.env.ENQUIRY_RATE_LIMIT_SECRET = rateLimitSecret;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  Reflect.set(enquirySiteConfig.email, "status", "confirmed");
}

function makeEnquiry(
  overrides: Partial<EnquirySubmission> = {},
): EnquirySubmission {
  return {
    submissionId: randomUUID(),
    source: "homepage",
    fullName: "Ada Lovelace",
    companyName: "Analytical Engines",
    email: "ada@example.com",
    phone: "+1 202 555 0142",
    serviceId: "ai-engineering",
    serviceName: "AI Engineering & Automation",
    requirements: "Explore a bounded workflow prototype.",
    ...overrides,
  };
}

function makeRequest(ip = "198.51.100.24", headers: HeadersInit = {}): Request {
  return new Request("https://baizron.com/api/enquiry", {
    method: "POST",
    headers: {
      "cf-connecting-ip": ip,
      ...Object.fromEntries(new Headers(headers)),
    },
  });
}

function jsonResponse(result: unknown, status = 200): Response {
  return new Response(JSON.stringify({ result }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function stubRedisAndMail(
  options: { waitForDelivery?: () => Promise<Response> } = {},
) {
  const store = new Map<string, string>();
  const counters = new Map<string, number>();
  const fetchMock = jest
    .spyOn(globalThis, "fetch")
    .mockImplementation(async (input, init) => {
      const url = String(input);
      if (url === "https://api.resend.com/emails") {
        return options.waitForDelivery
          ? options.waitForDelivery()
          : new Response(null, { status: 200 });
      }

      const command = JSON.parse(String(init?.body)) as (string | number)[];
      if (command[0] === "EVAL" && String(command[1]).includes("INCR")) {
        const key = String(command[3]);
        const count = (counters.get(key) ?? 0) + 1;
        counters.set(key, count);
        return jsonResponse(count);
      }
      if (command[0] === "EVAL") {
        const key = String(command[3]);
        if (store.get(key) === String(command[4])) {
          store.delete(key);
          return jsonResponse(1);
        }
        return jsonResponse(0);
      }
      if (command[0] === "SET") {
        const key = String(command[1]);
        const value = String(command[2]);
        if (command.includes("NX")) {
          if (store.has(key)) return jsonResponse(null);
          store.set(key, value);
          return jsonResponse("OK");
        }
        store.set(key, value);
        return jsonResponse("OK");
      }
      if (command[0] === "GET") {
        return jsonResponse(store.get(String(command[1])) ?? null);
      }
      throw new Error(`Unexpected Redis command: ${String(command[0])}`);
    });

  return { fetchMock, store };
}

beforeAll(async () => {
  await jest.isolateModulesAsync(async () => {
    const cloudflare = await import("../../src/server/cloudflare-context");
    const configuration = await import("@/config/site");
    enquiryServer = await import("@/server/enquiries");
    enquiryHttp = await import("@/server/enquiry-http");
    enquirySiteConfig = configuration.siteConfig;
    mockedCloudflareContext = jest.mocked(cloudflare.getCloudflareContext);
  });
  originalEmailValue = enquirySiteConfig.email.value;
  originalEmailStatus = enquirySiteConfig.email.status;
});

afterAll(() => {
  jest.resetModules();
});

beforeEach(() => {
  useCompleteLocalRuntime();
  mockedCloudflareContext.mockReturnValue({
    env: {},
  } as ReturnType<CloudflareContextGetter>);
});

afterEach(() => {
  jest.restoreAllMocks();
  for (const name of variableNames) {
    const value = originalEnvironment[name];
    if (value === undefined) Reflect.deleteProperty(process.env, name);
    else Reflect.set(process.env, name, value);
  }
  Reflect.set(enquirySiteConfig.email, "value", originalEmailValue);
  Reflect.set(enquirySiteConfig.email, "status", originalEmailStatus);
});

describe("enquiry request parsing", () => {
  it("reads JSON bodies and distinguishes missing, malformed, and oversized streams", async () => {
    const valid = await enquiryServer.readEnquiryRequest(
      new Request("https://baizron.com/api/enquiry", {
        method: "POST",
        body: JSON.stringify({ fullName: "Ada" }),
      }),
    );
    expect(valid).toEqual({ status: "ok", value: { fullName: "Ada" } });

    const malformed = await enquiryServer.readEnquiryRequest(
      new Request("https://baizron.com/api/enquiry", {
        method: "POST",
        body: "{invalid",
      }),
    );
    expect(malformed).toEqual({ status: "invalid" });

    const missingBody = await enquiryServer.readEnquiryRequest(
      new Request("https://baizron.com/api/enquiry"),
    );
    expect(missingBody).toEqual({ status: "invalid" });

    const oversized = await enquiryServer.readEnquiryRequest(
      new Request("https://baizron.com/api/enquiry", {
        method: "POST",
        body: "é".repeat(4097),
      }),
    );
    expect(oversized).toEqual({ status: "too-large" });
  });
});

describe("enquiry payload validation", () => {
  const validPayload = {
    submissionId: "5a11d6f1-8c48-4fdb-9a9e-c54a8bb59d80",
    source: "homepage",
    fullName: "Ada Lovelace",
    companyName: "Analytical Engines",
    email: " ADA@EXAMPLE.COM ",
    phone: "+1 (202) 555-0142",
    serviceId: "ai-engineering",
    requirements: "A private, scoped prototype.",
    consent: true,
    websiteUrl: "",
  };

  it("normalizes accepted fields and resolves the approved service label", () => {
    expect(enquiryServer.validateEnquiry(validPayload)).toEqual({
      valid: true,
      enquiry: {
        submissionId: validPayload.submissionId,
        source: "homepage",
        fullName: "Ada Lovelace",
        companyName: "Analytical Engines",
        email: "ada@example.com",
        phone: "+1 (202) 555-0142",
        serviceId: "ai-engineering",
        serviceName: "AI Engineering & Automation",
        requirements: "A private, scoped prototype.",
      },
    });
  });

  it.each([
    ["invalid source", { source: "unknown" }],
    ["invalid UUID", { submissionId: "not-a-uuid" }],
    ["honeypot submission", { websiteUrl: "https://spam.example" }],
    ["missing consent", { consent: false }],
    ["unknown service", { serviceId: "unapproved-service" }],
    ["oversized company", { companyName: "x".repeat(121) }],
    ["oversized requirements", { requirements: "x".repeat(2001) }],
    ["invalid field type", { email: 123 }],
  ])("rejects %s", (_, overrides) => {
    expect(
      enquiryServer.validateEnquiry({ ...validPayload, ...overrides }),
    ).toMatchObject({ valid: false });
  });

  it("rejects non-record values and sanitizes control characters", () => {
    expect(enquiryServer.validateEnquiry(null)).toMatchObject({ valid: false });
    expect(
      enquiryServer.validateEnquiry(["not", "an", "object"]),
    ).toMatchObject({
      valid: false,
    });
    expect(
      enquiryServer.validateEnquiry({
        ...validPayload,
        fullName: "  Ada\u0000 Lovelace  ",
        requirements: "Line one\r\nLine two\u0000",
      }),
    ).toMatchObject({
      valid: true,
      enquiry: {
        fullName: "Ada Lovelace",
        requirements: "Line one\r\nLine two",
      },
    });
  });
});

describe("processEnquiry", () => {
  it("fails closed when provider settings or a trusted visitor identity are missing", async () => {
    delete process.env.RESEND_API_KEY;
    expect(await processEnquiry(makeRequest(), makeEnquiry())).toEqual({
      status: "unavailable",
    });

    process.env.RESEND_API_KEY = "test-resend-key";
    expect(
      await processEnquiry(makeRequest("not-an-ip"), makeEnquiry()),
    ).toEqual({ status: "unavailable" });
    expect(globalThis.fetch).toBeDefined();
  });

  it("sends a validated notification once and returns idempotent acceptance on replay", async () => {
    const fetchMock = jest
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(null, { status: 200 }));
    const request = makeRequest("198.51.100.25");
    const enquiry = makeEnquiry();

    expect(await processEnquiry(request, enquiry)).toEqual({
      status: "accepted",
    });
    expect(await processEnquiry(request, enquiry)).toEqual({
      status: "already-accepted",
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, options] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    const payload = JSON.parse(String(options?.body));
    expect(payload).toMatchObject({
      from: "verified@baizron.com",
      to: ["contact@baizron.com"],
      reply_to: enquiry.email,
      subject: "New website enquiry from Ada Lovelace",
    });
    expect(payload.text).toContain(enquiry.requirements);
  });

  it("applies the configured rate limit to repeated submissions from one client", async () => {
    const fetchMock = jest
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(null, { status: 200 }));
    const maxSubmissions =
      enquirySiteConfig.abusePreventionRetention.value.maxSubmissions;
    const request = makeRequest("198.51.100.26");

    for (let index = 0; index < maxSubmissions; index += 1) {
      expect(await processEnquiry(request, makeEnquiry())).toEqual({
        status: "accepted",
      });
    }
    expect(await processEnquiry(request, makeEnquiry())).toEqual({
      status: "rate-limited",
    });
    expect(fetchMock).toHaveBeenCalledTimes(maxSubmissions);
  });

  it("releases a failed local reservation so a corrected delivery can retry", async () => {
    const fetchMock = jest
      .spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new Error("network unavailable"))
      .mockResolvedValueOnce(new Response(null, { status: 200 }));
    const request = makeRequest("198.51.100.27");
    const enquiry = makeEnquiry();

    await expect(processEnquiry(request, enquiry)).rejects.toMatchObject({
      name: "EnquiryInfrastructureError",
      stage: "delivery",
    });
    expect(await processEnquiry(request, enquiry)).toEqual({
      status: "accepted",
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("reports provider rejection without marking the submission accepted", async () => {
    const fetchMock = jest
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response("provider unavailable", { status: 503 }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 200 }));
    const request = makeRequest("198.51.100.28");
    const enquiry = makeEnquiry();

    await expect(processEnquiry(request, enquiry)).rejects.toMatchObject({
      stage: "delivery",
      providerStatus: 503,
    });
    expect(await processEnquiry(request, enquiry)).toEqual({
      status: "accepted",
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("supports Redis-backed reservation, delivery, acceptance and replay", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "https://redis.example";
    process.env.UPSTASH_REDIS_REST_TOKEN = "redis-token";
    const { fetchMock } = stubRedisAndMail();
    const request = makeRequest("198.51.100.29");
    const enquiry = makeEnquiry();

    expect(await processEnquiry(request, enquiry)).toEqual({
      status: "accepted",
    });
    expect(await processEnquiry(request, enquiry)).toEqual({
      status: "already-accepted",
    });
    expect(
      fetchMock.mock.calls.filter(
        ([url]) => url === "https://api.resend.com/emails",
      ),
    ).toHaveLength(1);
  });

  it("returns processing while a Redis reservation is being delivered", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "https://redis.example";
    process.env.UPSTASH_REDIS_REST_TOKEN = "redis-token";
    let deliveryStarted!: () => void;
    let finishDelivery!: (response: Response) => void;
    const started = new Promise<void>((resolve) => {
      deliveryStarted = resolve;
    });
    const delayedDelivery = new Promise<Response>((resolve) => {
      finishDelivery = resolve;
    });
    const { fetchMock } = stubRedisAndMail({
      waitForDelivery: () => {
        deliveryStarted();
        return delayedDelivery;
      },
    });
    const request = makeRequest("198.51.100.30");
    const enquiry = makeEnquiry();

    const firstSubmission = processEnquiry(request, enquiry);
    await started;
    expect(await processEnquiry(request, enquiry)).toEqual({
      status: "processing",
    });
    finishDelivery(new Response(null, { status: 200 }));
    expect(await firstSubmission).toEqual({ status: "accepted" });
    expect(
      fetchMock.mock.calls.filter(
        ([url]) => url === "https://api.resend.com/emails",
      ),
    ).toHaveLength(1);
  });

  it("reports invalid Redis configuration and Redis failures explicitly", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "http://redis.example";
    process.env.UPSTASH_REDIS_REST_TOKEN = "redis-token";
    expect(await processEnquiry(makeRequest(), makeEnquiry())).toEqual({
      status: "unavailable",
    });

    process.env.UPSTASH_REDIS_REST_URL = "https://redis.example";
    const fetchMock = jest
      .spyOn(globalThis, "fetch")
      .mockRejectedValue(new Error("Redis connection failed"));
    await expect(
      processEnquiry(makeRequest("198.51.100.31"), makeEnquiry()),
    ).rejects.toBeInstanceOf(enquiryServer.EnquiryInfrastructureError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("handles an actual consumed POST request without reconstructing its body", async () => {
    const fetchMock = jest
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(null, { status: 200 }));
    const request = new Request("https://baizron.com/api/enquiry", {
      method: "POST",
      headers: {
        "cf-connecting-ip": "198.51.100.33",
        "content-type": "application/json",
        host: "baizron.com",
        origin: "https://baizron.com",
        "sec-fetch-site": "same-origin",
      },
      body: JSON.stringify({
        submissionId: "5a11d6f1-8c48-4fdb-9a9e-c54a8bb59d80",
        source: "homepage",
        fullName: "Ada Lovelace",
        companyName: "Analytical Engines",
        email: "ada@example.com",
        phone: "+1 202 555 0142",
        serviceId: "ai-engineering",
        requirements: "Actual handler consumption regression.",
        consent: true,
        websiteUrl: "",
      }),
    });

    const response = await enquiryHttp.handleEnquiryPost(request, {
      bindings: process.env,
      clientIp: "198.51.100.33",
    });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      accepted: true,
      message: "Your enquiry was accepted for delivery.",
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("rejects malformed or nonnumeric Redis rate-limit responses", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "https://redis.example";
    process.env.UPSTASH_REDIS_REST_TOKEN = "redis-token";
    const badResponses = [
      new Response("unavailable", { status: 503 }),
      {
        ok: true,
        status: 200,
        json: async () => {
          throw new SyntaxError("bad response");
        },
      } as unknown as Response,
      jsonResponse("not-a-count"),
      new Response(JSON.stringify({ error: "Redis rejected command" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    ];

    for (const [index, badResponse] of badResponses.entries()) {
      jest.spyOn(globalThis, "fetch").mockResolvedValueOnce(badResponse);
      await expect(
        processEnquiry(makeRequest(`198.51.100.${40 + index}`), makeEnquiry()),
      ).rejects.toMatchObject({ stage: "rate-limit" });
      jest.restoreAllMocks();
    }
  });
});
