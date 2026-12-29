import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import process from "node:process";

const requestedCommand = process.argv[2];
const isCloudflareBuild =
  requestedCommand === "build:cloudflare" ||
  requestedCommand === "build:cloudflare:preview";
const isProductionBuild =
  requestedCommand === "build:production" ||
  requestedCommand === "build:cloudflare";
const command =
  isProductionBuild || isCloudflareBuild ? "build" : requestedCommand;

if (command !== "build" && command !== "start") {
  throw new Error(
    "Usage: next-command.mjs <build|build:production|build:cloudflare|build:cloudflare:preview|start> [Next.js arguments]",
  );
}

const deploymentEnvironment = isProductionBuild
  ? "production"
  : command === "start" && process.env.DEPLOY_ENV === "production"
    ? "production"
    : process.env.DEPLOY_ENV === "local-preview"
      ? "local-preview"
      : "preview";
const env = {
  ...process.env,
  DEPLOY_ENV: deploymentEnvironment,
  ...(isCloudflareBuild
    ? {
        NEXT_PRIVATE_STANDALONE: "true",
        NEXT_PRIVATE_OUTPUT_TRACE_ROOT: fileURLToPath(
          new URL("..", import.meta.url),
        ),
      }
    : {}),
};

function run(executable, args, shell = false) {
  const result = spawnSync(executable, args, {
    env,
    shell,
    stdio: "inherit",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status === null) {
    console.error(
      `${executable} was terminated by ${result.signal ?? "an unknown signal"}.`,
    );
    return 1;
  }

  return result.status;
}

if (isProductionBuild) {
  const validationStatus = run(
    "npm",
    ["run", "check:pending"],
    process.platform === "win32",
  );
  if (validationStatus !== 0) {
    process.exitCode = validationStatus;
  } else {
    const nextCli = fileURLToPath(
      new URL("../node_modules/next/dist/bin/next", import.meta.url),
    );
    process.exitCode = run(process.execPath, [
      nextCli,
      "build",
      ...process.argv.slice(3),
    ]);
  }
} else {
  const nextCli = fileURLToPath(
    new URL("../node_modules/next/dist/bin/next", import.meta.url),
  );
  process.exitCode = run(process.execPath, [
    nextCli,
    command,
    ...process.argv.slice(3),
  ]);
}
