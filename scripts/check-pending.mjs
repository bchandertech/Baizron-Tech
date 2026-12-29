import process from "node:process";
import { getPendingSiteValues } from "../src/config/site.ts";
import {
  getPendingEnquiryEnvironment,
  isProductionBuild,
} from "../src/config/production-readiness.ts";

if (!isProductionBuild()) {
  console.log("Pending-value guard skipped outside production.");
} else {
  const pendingValues = [
    ...getPendingSiteValues(),
    ...getPendingEnquiryEnvironment(),
  ];

  if (pendingValues.length > 0) {
    console.error(
      `Production build blocked; confirm required site values: ${pendingValues.join(", ")}`,
    );
    process.exitCode = 1;
  }
}
