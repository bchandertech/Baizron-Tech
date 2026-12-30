import {
  EnquiryInfrastructureError,
  processEnquiry,
  readEnquiryRequest,
  validateEnquiry,
  type EnquiryWorkerRuntime,
} from "./enquiries";

const jsonHeaders = {
  "Cache-Control": "no-store",
  "Content-Security-Policy":
    "base-uri 'self'; form-action 'self'; object-src 'none'; frame-ancestors 'none'",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

function jsonResponse(
  body: Readonly<Record<string, boolean | string>>,
  status = 200,
  headers: HeadersInit = {},
) {
  return Response.json(body, {
    status,
    headers: { ...jsonHeaders, ...headers },
  });
}

function isSameOriginRequest(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const requestUrl = new URL(request.url);
    const host =
      request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
      request.headers.get("host");
    const protocol =
      request.headers
        .get("x-forwarded-proto")
        ?.split(",")[0]
        ?.trim()
        .replace(/:$/, "") || requestUrl.protocol.slice(0, -1);
    return (
      Boolean(host) &&
      new URL(origin).origin === new URL(`${protocol}://${host}`).origin
    );
  } catch {
    return false;
  }
}

function logUnexpectedEnquiryError(error: unknown): void {
  if (!(error instanceof Error)) {
    console.error("Unexpected enquiry processing error.", {
      name: "UnknownError",
      message: null,
    });
    return;
  }

  const message =
    error.name === "TypeError" &&
    error.message === "Cannot reconstruct a Request with a used body."
      ? error.message
      : "[redacted]";
  console.error("Unexpected enquiry processing error.", {
    name: error.name,
    message,
  });
}

export async function handleEnquiryPost(
  request: Request,
  runtime?: EnquiryWorkerRuntime,
): Promise<Response> {
  if (!isSameOriginRequest(request))
    return jsonResponse({ message: "Request rejected." }, 403);
  if (
    request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !==
    "application/json"
  ) {
    return jsonResponse({ message: "A JSON request is required." }, 415);
  }
  const body = await readEnquiryRequest(request);
  if (body.status === "too-large")
    return jsonResponse(
      { message: "The enquiry is too large to submit." },
      413,
    );
  if (body.status === "invalid")
    return jsonResponse(
      { message: "Please check the enquiry form fields." },
      400,
    );
  const validation = validateEnquiry(body.value);
  if (!validation.valid)
    return jsonResponse({ message: validation.message }, 400);
  try {
    const result = await processEnquiry(request, validation.enquiry, runtime);
    switch (result.status) {
      case "accepted":
      case "already-accepted":
        return jsonResponse({
          accepted: true,
          message: "Your enquiry was accepted for delivery.",
        });
      case "rate-limited":
        return jsonResponse(
          {
            message:
              "Too many submissions were received. Please wait before trying again.",
          },
          429,
          { "Retry-After": "900" },
        );
      case "processing":
        return jsonResponse(
          {
            message:
              "This enquiry is already being processed. Please wait a moment before trying again.",
          },
          409,
        );
      case "conflict":
        return jsonResponse(
          {
            code: "idempotency_conflict",
            message:
              "This submission identifier was already used for different enquiry details. Please submit again.",
          },
          409,
        );
      case "unavailable":
        return jsonResponse(
          {
            message:
              "The enquiry service is not configured yet. Please try again later.",
          },
          503,
        );
    }
  } catch (error) {
    if (error instanceof EnquiryInfrastructureError) {
      console.error(
        `Enquiry ${error.stage} service failed.`,
        error.providerStatus ?? "connection error",
      );
      return jsonResponse(
        {
          message:
            error.stage === "delivery"
              ? "We could not deliver your enquiry. Your form details are still here; please try again."
              : "The enquiry service is temporarily unavailable. Please try again later.",
        },
        error.stage === "delivery" ? 502 : 503,
      );
    }
    logUnexpectedEnquiryError(error);
    return jsonResponse(
      { message: "We could not submit your enquiry. Please try again later." },
      500,
    );
  }
}
