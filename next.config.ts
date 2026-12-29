import type { NextConfig } from "next";
import { getPendingSiteValues } from "./src/config/site";
import {
  getPendingEnquiryEnvironment,
  isProductionBuild,
} from "./src/config/production-readiness";

const isStaticExport = process.env.NEXT_STATIC_EXPORT === "true";

if (process.env.npm_lifecycle_event !== "typecheck" && isProductionBuild()) {
  const pendingValues = [
    ...getPendingSiteValues(),
    ...(isStaticExport ? [] : getPendingEnquiryEnvironment()),
  ];

  if (pendingValues.length > 0) {
    throw new Error(
      `Production build blocked; confirm required site values: ${pendingValues.join(", ")}`,
    );
  }
}

const nextConfig: NextConfig = {
  output: isStaticExport
    ? "export"
    : process.env.NEXT_PRIVATE_STANDALONE === "true"
      ? "standalone"
      : undefined,
  env: {
    DEPLOY_ENV: process.env.DEPLOY_ENV ?? "preview",
  },
  trailingSlash: false,
  images: { unoptimized: true },
  ...(!isStaticExport
    ? {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                {
                  key: "Content-Security-Policy",
                  value:
                    "base-uri 'self'; form-action 'self'; object-src 'none'; frame-ancestors 'none'",
                },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
              ],
            },
          ];
        },
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
