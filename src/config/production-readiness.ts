const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isProductionBuild(
  environment: NodeJS.ProcessEnv = process.env,
): boolean {
  const isExplicitPreview =
    environment.DEPLOY_ENV === "preview" ||
    environment.DEPLOY_ENV === "local-preview";

  return (
    !isExplicitPreview &&
    (environment.DEPLOY_ENV === "production" ||
      environment.NODE_ENV === "production" ||
      environment.npm_lifecycle_event === "prebuild")
  );
}

export function getPendingEnquiryEnvironment(
  environment: NodeJS.ProcessEnv = process.env,
): string[] {
  const missing: string[] = [];
  const requiredValues = [
    "RESEND_API_KEY",
    "RESEND_FROM_EMAIL",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
    "ENQUIRY_RATE_LIMIT_SECRET",
  ] as const;

  for (const key of requiredValues) {
    if (!environment[key]?.trim()) {
      missing.push(key);
    }
  }

  const sender = environment.RESEND_FROM_EMAIL?.trim();
  if (sender && !emailPattern.test(sender)) {
    missing.push("RESEND_FROM_EMAIL (valid email address required)");
  }

  const redisUrl = environment.UPSTASH_REDIS_REST_URL?.trim();
  if (redisUrl) {
    try {
      if (new URL(redisUrl).protocol !== "https:") {
        missing.push("UPSTASH_REDIS_REST_URL (HTTPS required)");
      }
    } catch {
      missing.push("UPSTASH_REDIS_REST_URL (valid URL required)");
    }
  }

  const rateLimitSecret = environment.ENQUIRY_RATE_LIMIT_SECRET?.trim();
  if (rateLimitSecret && rateLimitSecret.length < 32) {
    missing.push("ENQUIRY_RATE_LIMIT_SECRET (minimum 32 characters required)");
  }

  return missing;
}
