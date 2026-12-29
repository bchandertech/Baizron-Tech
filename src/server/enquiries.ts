import { createHash, createHmac } from "node:crypto";
import { isIP } from "node:net";
import { getConfirmedValue, serviceCatalogue, siteConfig } from "@/config/site";
import {
  isValidEnquiryEmailAddress,
  validateEnquiryContactFields,
} from "@/lib/enquiry-validation";

const maxRequestBytes = 8 * 1024;
const processingLeaseSeconds = 5 * 60;
const localRateLimitIdentity = "local-preview";
const crossZoneWorkerIp = "2a06:98c0:3600::103";
const submissionIdPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type EnquirySubmission = Readonly<{
  submissionId: string;
  source: "homepage" | "contact-page";
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceId: string;
  serviceName: string;
  requirements: string;
}>;

type RedisConfiguration = Readonly<{
  url: string;
  token: string;
}>;

type EnquiryRuntimeConfiguration = Readonly<{
  resendApiKey: string;
  fromEmail: string;
  recipientEmail: string;
  rateLimitSecret: string;
  redis: RedisConfiguration | null;
}>;

export type EnquiryWorkerRuntime = Readonly<{
  bindings: Readonly<Record<string, string | undefined>>;
  clientIp: string | undefined;
}>;

type LocalEntry = {
  count?: number;
  status?: "processing" | "accepted";
  payloadHash?: string;
  expiresAt: number;
};

const localRateLimits = new Map<string, LocalEntry>();
const localSubmissions = new Map<string, LocalEntry>();
const activeServiceIds: ReadonlySet<string> = new Set([
  ...serviceCatalogue.map((category) => category.id),
  ...serviceCatalogue.flatMap((category) =>
    category.services
      .filter(
        (service) =>
          service.readiness === "approved-ready" ||
          service.readiness === "approved-discovery",
      )
      .map((service) => service.id),
  ),
  "multiple-services",
  "other-not-sure",
  "other",
]);
const serviceNames: ReadonlyMap<string, string> = new Map([
  ...serviceCatalogue.map((category) => [category.id, category.name] as const),
  ...serviceCatalogue.flatMap((category) =>
    category.services.map((service) => [service.id, service.name] as const),
  ),
  ["multiple-services", "Multiple Services"] as const,
  ["other-not-sure", "Not Sure Yet"] as const,
  ["other", "Other"] as const,
]);

type EnquiryRuntimeEnvironment = Readonly<{
  nodeEnvironment: string | undefined;
  deployEnvironment: string | undefined;
}>;

export class EnquiryInfrastructureError extends Error {
  constructor(
    readonly stage: "rate-limit" | "idempotency" | "delivery",
    readonly providerStatus?: number,
  ) {
    super(`Enquiry ${stage} service failed.`);
    this.name = "EnquiryInfrastructureError";
  }
}

export function getRateLimitClientIdentity(
  request: Request,
  runtimeEnvironment: EnquiryRuntimeEnvironment = {
    nodeEnvironment: process.env.NODE_ENV,
    deployEnvironment: process.env.DEPLOY_ENV,
  },
  hasCloudflareContext = false,
): string | null {
  if (runtimeEnvironment.nodeEnvironment !== "production") {
    return localRateLimitIdentity;
  }

  if (!hasCloudflareContext) {
    if (
      runtimeEnvironment.deployEnvironment === "preview" ||
      runtimeEnvironment.deployEnvironment === "local-preview"
    ) {
      return localRateLimitIdentity;
    }
    throw new EnquiryInfrastructureError("rate-limit");
  }

  if (request.headers.has("cf-worker")) {
    return null;
  }

  const clientIp = request.headers.get("cf-connecting-ip")?.trim();
  if (
    !clientIp ||
    clientIp.length > 100 ||
    clientIp.includes(",") ||
    clientIp.toLowerCase() === crossZoneWorkerIp ||
    isIP(clientIp) === 0
  ) {
    return null;
  }

  return clientIp;
}

export type EnquiryValidation =
  | { valid: true; enquiry: EnquirySubmission }
  | { valid: false; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeText(value: unknown, allowNewlines = false): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const controlCharacters = allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;

  return value.normalize("NFKC").replace(controlCharacters, "").trim();
}

export function validateEnquiry(value: unknown): EnquiryValidation {
  if (!isRecord(value)) {
    return { valid: false, message: "Please check the enquiry form fields." };
  }

  const submissionId = sanitizeText(value.submissionId);
  const source =
    value.source === "homepage" || value.source === "contact-page"
      ? value.source
      : null;
  const fullName = sanitizeText(value.fullName) ?? "";
  const companyName = sanitizeText(value.companyName) ?? "";
  const email = sanitizeText(value.email)?.toLowerCase() ?? "";
  const phone = sanitizeText(value.phone) ?? "";
  const serviceId = sanitizeText(value.serviceId) ?? "";
  const requirements = sanitizeText(value.requirements, true) ?? "";
  const consent = value.consent === true;
  const websiteUrl = sanitizeText(value.websiteUrl);
  const contactFieldErrors = validateEnquiryContactFields(
    fullName,
    email,
    phone,
    consent,
  );

  if (websiteUrl) {
    return { valid: false, message: "Please check the enquiry form fields." };
  }

  if (
    !submissionId ||
    !submissionIdPattern.test(submissionId) ||
    !source ||
    Object.keys(contactFieldErrors).length > 0 ||
    companyName.length > 120 ||
    (serviceId.length > 0 && !activeServiceIds.has(serviceId)) ||
    requirements.length > 2000
  ) {
    return {
      valid: false,
      message:
        "Please check all required fields and consent before submitting.",
    };
  }

  return {
    valid: true,
    enquiry: {
      submissionId,
      source,
      fullName,
      companyName,
      email,
      phone,
      serviceId,
      serviceName: serviceId
        ? (serviceNames.get(serviceId) ?? serviceId)
        : "Not selected",
      requirements,
    },
  };
}

export async function readEnquiryRequest(
  request: Request,
): Promise<
  | { status: "ok"; value: unknown }
  | { status: "too-large" }
  | { status: "invalid" }
> {
  const reader = request.body?.getReader();
  if (!reader) {
    return { status: "invalid" };
  }

  const decoder = new TextDecoder();
  let text = "";
  let byteLength = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    byteLength += value.byteLength;
    if (byteLength > maxRequestBytes) {
      await reader.cancel();
      return { status: "too-large" };
    }
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();

  try {
    return { status: "ok", value: JSON.parse(text) as unknown };
  } catch {
    return { status: "invalid" };
  }
}

function getRuntimeConfiguration(
  environment: Readonly<Record<string, string | undefined>> = process.env,
): EnquiryRuntimeConfiguration | null {
  const resendApiKey = environment.RESEND_API_KEY?.trim();
  const fromEmail = environment.RESEND_FROM_EMAIL?.trim();
  const configuredEmail = environment.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
  const recipientEmail = configuredEmail
    ? configuredEmail
    : getConfirmedValue(siteConfig.email);
  const rateLimitSecret = environment.ENQUIRY_RATE_LIMIT_SECRET?.trim();
  const redisUrl = environment.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = environment.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (
    !resendApiKey ||
    !fromEmail ||
    !isValidEnquiryEmailAddress(fromEmail) ||
    !recipientEmail ||
    !rateLimitSecret ||
    rateLimitSecret.length < 32
  ) {
    return null;
  }

  const redisConfigured = Boolean(redisUrl || redisToken);
  if (redisConfigured && (!redisUrl || !redisToken)) {
    return null;
  }

  if (redisUrl) {
    try {
      if (new URL(redisUrl).protocol !== "https:") {
        return null;
      }
    } catch {
      return null;
    }
  }

  const isProduction =
    environment.NODE_ENV === "production" &&
    environment.DEPLOY_ENV !== "preview" &&
    environment.DEPLOY_ENV !== "local-preview";
  if (isProduction && (!redisUrl || !redisToken)) {
    return null;
  }

  return {
    resendApiKey,
    fromEmail,
    recipientEmail,
    rateLimitSecret,
    redis: redisUrl && redisToken ? { url: redisUrl, token: redisToken } : null,
  };
}

async function redisCommand(
  configuration: RedisConfiguration,
  command: readonly (string | number)[],
  stage: "rate-limit" | "idempotency",
): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(configuration.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${configuration.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(command),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new EnquiryInfrastructureError(stage);
  }

  if (!response.ok) {
    throw new EnquiryInfrastructureError(stage, response.status);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new EnquiryInfrastructureError(stage, response.status);
  }

  if (!isRecord(payload) || typeof payload.error === "string") {
    throw new EnquiryInfrastructureError(stage, response.status);
  }

  return payload.result;
}

function purgeExpired(entries: Map<string, LocalEntry>, now: number) {
  for (const [key, entry] of entries) {
    if (entry.expiresAt <= now) {
      entries.delete(key);
    }
  }
}

function hashSubmissionId(submissionId: string): string {
  return createHash("sha256").update(submissionId).digest("hex");
}

function hashSubmissionPayload(
  enquiry: EnquirySubmission,
  secret: string,
): string {
  return createHmac("sha256", secret)
    .update(
      JSON.stringify([
        enquiry.source,
        enquiry.fullName,
        enquiry.companyName,
        enquiry.email,
        enquiry.phone,
        enquiry.serviceId,
        enquiry.serviceName,
        enquiry.requirements,
      ]),
    )
    .digest("hex");
}

async function incrementRateLimit(
  configuration: EnquiryRuntimeConfiguration,
  clientIpHash: string,
): Promise<number> {
  if (configuration.redis) {
    const result = await redisCommand(
      configuration.redis,
      [
        "EVAL",
        "local count = redis.call('INCR', KEYS[1]); if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]); end; return count",
        1,
        `enquiry:rate:${clientIpHash}`,
        siteConfig.abusePreventionRetention.value.rateLimitWindowSeconds,
      ],
      "rate-limit",
    );

    if (typeof result !== "number") {
      throw new EnquiryInfrastructureError("rate-limit");
    }
    return result;
  }

  const now = Date.now();
  purgeExpired(localRateLimits, now);
  const key = `enquiry:rate:${clientIpHash}`;
  const current = localRateLimits.get(key);
  if (!current) {
    localRateLimits.set(key, {
      count: 1,
      expiresAt:
        now +
        siteConfig.abusePreventionRetention.value.rateLimitWindowSeconds * 1000,
    });
    return 1;
  }
  current.count = (current.count ?? 0) + 1;
  return current.count;
}

type ReservationStatus = "reserved" | "accepted" | "processing" | "conflict";

async function reserveSubmission(
  configuration: EnquiryRuntimeConfiguration,
  submissionIdHash: string,
  payloadHash: string,
): Promise<ReservationStatus> {
  const key = `enquiry:idempotency:${submissionIdHash}`;
  const processingValue = `processing:${payloadHash}`;

  if (configuration.redis) {
    const result = await redisCommand(
      configuration.redis,
      ["SET", key, processingValue, "EX", processingLeaseSeconds, "NX"],
      "idempotency",
    );
    if (result === "OK") {
      return "reserved";
    }
    const existing = await redisCommand(
      configuration.redis,
      ["GET", key],
      "idempotency",
    );
    if (existing === `accepted:${payloadHash}`) {
      return "accepted";
    }
    if (existing === processingValue) {
      return "processing";
    }
    return "conflict";
  }

  const now = Date.now();
  purgeExpired(localSubmissions, now);
  const existing = localSubmissions.get(key);
  if (existing && existing.payloadHash !== payloadHash) {
    return "conflict";
  }
  if (existing?.status === "accepted") {
    return "accepted";
  }
  if (existing?.status === "processing") {
    return "processing";
  }
  localSubmissions.set(key, {
    status: "processing",
    payloadHash,
    expiresAt: now + processingLeaseSeconds * 1000,
  });
  return "reserved";
}

async function markSubmissionAccepted(
  configuration: EnquiryRuntimeConfiguration,
  submissionIdHash: string,
  payloadHash: string,
): Promise<void> {
  const key = `enquiry:idempotency:${submissionIdHash}`;
  if (configuration.redis) {
    const result = await redisCommand(
      configuration.redis,
      [
        "SET",
        key,
        `accepted:${payloadHash}`,
        "EX",
        siteConfig.abusePreventionRetention.value.idempotencyWindowSeconds,
      ],
      "idempotency",
    );
    if (result !== "OK") {
      throw new EnquiryInfrastructureError("idempotency");
    }
    return;
  }

  localSubmissions.set(key, {
    status: "accepted",
    payloadHash,
    expiresAt:
      Date.now() +
      siteConfig.abusePreventionRetention.value.idempotencyWindowSeconds * 1000,
  });
}

async function releaseSubmission(
  configuration: EnquiryRuntimeConfiguration,
  submissionIdHash: string,
  payloadHash: string,
): Promise<void> {
  const key = `enquiry:idempotency:${submissionIdHash}`;
  if (configuration.redis) {
    await redisCommand(
      configuration.redis,
      [
        "EVAL",
        "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]); end; return 0",
        1,
        key,
        `processing:${payloadHash}`,
      ],
      "idempotency",
    );
    return;
  }
  const existing = localSubmissions.get(key);
  if (
    existing?.status === "processing" &&
    existing.payloadHash === payloadHash
  ) {
    localSubmissions.delete(key);
  }
}

async function sendEnquiryNotification(
  configuration: EnquiryRuntimeConfiguration,
  enquiry: EnquirySubmission,
): Promise<void> {
  const requirements = enquiry.requirements || "(not provided)";
  const message = [
    `New website enquiry (${enquiry.source})`,
    "",
    `Name: ${enquiry.fullName}`,
    `Company: ${enquiry.companyName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Service: ${enquiry.serviceName}`,
    "",
    "Project requirements:",
    requirements,
  ].join("\n");

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${configuration.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: configuration.fromEmail,
        to: [configuration.recipientEmail],
        reply_to: enquiry.email,
        subject: `New website enquiry from ${enquiry.fullName}`,
        text: message,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw new EnquiryInfrastructureError("delivery");
  }

  if (!response.ok) {
    throw new EnquiryInfrastructureError("delivery", response.status);
  }
}

export async function processEnquiry(
  request: Request,
  enquiry: EnquirySubmission,
  workerRuntime?: EnquiryWorkerRuntime,
): Promise<
  | { status: "accepted" }
  | { status: "rate-limited" }
  | { status: "already-accepted" }
  | { status: "processing" }
  | { status: "conflict" }
  | { status: "unavailable" }
> {
  const environment = workerRuntime?.bindings ?? process.env;
  const configuration = getRuntimeConfiguration(environment);
  if (!configuration) {
    return { status: "unavailable" };
  }

  const runtimeEnvironment = {
    nodeEnvironment: environment.NODE_ENV ?? "production",
    deployEnvironment: environment.DEPLOY_ENV ?? "production",
  };
  const identity = workerRuntime
    ? getRateLimitClientIdentity(
        new Request(request, {
          headers: new Headers(request.headers),
        }),
        runtimeEnvironment,
        true,
      )
    : getRateLimitClientIdentity(request, runtimeEnvironment);
  const clientIpHash = workerRuntime
    ? (workerRuntime.clientIp &&
        workerRuntime.clientIp.length <= 100 &&
        !workerRuntime.clientIp.includes(",") &&
        workerRuntime.clientIp.toLowerCase() !== crossZoneWorkerIp &&
        !request.headers.has("cf-worker") &&
        isIP(workerRuntime.clientIp) !== 0
        ? createHmac("sha256", configuration.rateLimitSecret)
            .update(workerRuntime.clientIp)
            .digest("hex")
        : null)
    : identity
      ? createHmac("sha256", configuration.rateLimitSecret)
          .update(identity)
          .digest("hex")
      : null;
  if (!clientIpHash) {
    return { status: "unavailable" };
  }

  const submissionIdHash = hashSubmissionId(enquiry.submissionId);
  if (
    (await incrementRateLimit(configuration, clientIpHash)) >
    siteConfig.abusePreventionRetention.value.maxSubmissions
  ) {
    return { status: "rate-limited" };
  }

  const payloadHash = hashSubmissionPayload(
    enquiry,
    configuration.rateLimitSecret,
  );
  const reservation = await reserveSubmission(
    configuration,
    submissionIdHash,
    payloadHash,
  );
  if (reservation === "accepted") {
    return { status: "already-accepted" };
  }
  if (reservation === "processing") {
    return { status: "processing" };
  }

  try {
    await sendEnquiryNotification(configuration, enquiry);
    await markSubmissionAccepted(configuration, submissionIdHash, payloadHash);
  } catch (error) {
    try {
      await releaseSubmission(configuration, submissionIdHash, payloadHash);
    } catch {
      console.error("Could not release the enquiry idempotency reservation.");
    }
    throw error;
  }

  return { status: "accepted" };
}
