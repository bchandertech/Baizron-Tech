import process from "node:process";
import { getPendingSiteValues } from "../src/config/site.ts";

const pending = getPendingSiteValues();
if (pending.length > 0) {
  console.error(
    `Static production build blocked; confirm required public site values: ${pending.join(", ")}`,
  );
  process.exitCode = 1;
} else {
  console.log("Static production public configuration is ready.");
}
