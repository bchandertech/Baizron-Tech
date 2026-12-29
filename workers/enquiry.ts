import { handleEnquiryPost } from "../src/server/enquiry-http";

interface EnquiryEnvironment {
  ASSETS: { fetch(request: Request): Promise<Response> };
  BUSINESS_EMAIL: string;
  RESEND_API_KEY: string;
  RESEND_FROM_EMAIL: string;
  UPSTASH_REDIS_REST_URL: string;
  UPSTASH_REDIS_REST_TOKEN: string;
  ENQUIRY_RATE_LIMIT_SECRET: string;
}

const enquiryWorker = {
  async fetch(request: Request, env: EnquiryEnvironment): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== "/api/enquiry") {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed.", {
        status: 405,
        headers: {
          Allow: "POST",
          "Cache-Control": "no-store",
          "Content-Security-Policy":
            "base-uri 'self'; form-action 'self'; object-src 'none'; frame-ancestors 'none'",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
        },
      });
    }

    return handleEnquiryPost(request, {
      bindings: {
        NODE_ENV: "production",
        DEPLOY_ENV: "production",
        NEXT_PUBLIC_BUSINESS_EMAIL: env.BUSINESS_EMAIL,
        RESEND_API_KEY: env.RESEND_API_KEY,
        RESEND_FROM_EMAIL: env.RESEND_FROM_EMAIL,
        UPSTASH_REDIS_REST_URL: env.UPSTASH_REDIS_REST_URL,
        UPSTASH_REDIS_REST_TOKEN: env.UPSTASH_REDIS_REST_TOKEN,
        ENQUIRY_RATE_LIMIT_SECRET: env.ENQUIRY_RATE_LIMIT_SECRET,
      },
      clientIp: request.headers.get("cf-connecting-ip")?.trim(),
    });
  },
};

export default enquiryWorker;
