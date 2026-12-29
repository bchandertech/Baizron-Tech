import { readFile, writeFile } from "node:fs/promises";
import { patchCode } from "@opennextjs/aws/build/patch/astCodePatcher.js";

const workerHandlerPath = ".open-next/server-functions/default/handler.mjs";
const workerHandler = await readFile(workerHandlerPath, "utf8");
const pendingLookups =
  workerHandler.match(/this\.pending\.get\(/g)?.length ?? 0;
const patchMarker = "/* baizron-response-cache-batcher-patch:v1 */";
const patchMarkerCount =
  workerHandler.match(/\/\* baizron-response-cache-batcher-patch:v1 \*\//g)
    ?.length ?? 0;
const completionMarker = workerHandler.match(
  /\/\* baizron-response-cache-patch:v1 count=(\d+) \*\/\s*$/,
);

if (pendingLookups === 0) {
  const completedPatchCount = Number(completionMarker?.[1]);

  if (
    !completionMarker ||
    completedPatchCount === 0 ||
    patchMarkerCount !== completedPatchCount
  ) {
    throw new Error(
      `No unpatched Next.js response-cache batcher lookups or valid patch marker found in ${workerHandlerPath}.`,
    );
  }

  console.info(
    `Response-cache batcher patch already applied to ${completedPatchCount} Worker bundle locations.`,
  );
} else {
  if (patchMarkerCount > 0 || completionMarker) {
    throw new Error(
      `Found a partially patched response-cache bundle in ${workerHandlerPath}.`,
    );
  }

  const skipCrossRequestBatcherJoinRule = `
  rule:
    pattern:
      context: let $PENDING = this.pending.get($KEY)
      selector: variable_declarator
    inside:
      kind: lexical_declaration
      precedes:
        pattern: if ($PENDING) return $PENDING;
      inside:
        kind: method_definition
        stopBy: end
        all:
          - has:
              field: name
              regex: ^batch$
          - has:
              pattern: this.pending.delete($KEY)
              stopBy: end
  fix: $PENDING = undefined ${patchMarker}
  `;

  const patchedWorkerHandler = patchCode(
    workerHandler,
    skipCrossRequestBatcherJoinRule,
  );
  const remainingPendingLookups =
    patchedWorkerHandler.match(/this\.pending\.get\(/g)?.length ?? 0;
  const patchedMarkerCount =
    patchedWorkerHandler.match(
      /\/\* baizron-response-cache-batcher-patch:v1 \*\//g,
    )?.length ?? 0;

  if (
    patchedWorkerHandler === workerHandler ||
    remainingPendingLookups > 0 ||
    patchedMarkerCount !== pendingLookups
  ) {
    throw new Error(
      `Failed to patch all response-cache batcher lookups in ${workerHandlerPath} (${remainingPendingLookups} remain, ${patchedMarkerCount} of ${pendingLookups} marked).`,
    );
  }

  await writeFile(
    workerHandlerPath,
    `${patchedWorkerHandler}\n/* baizron-response-cache-patch:v1 count=${patchedMarkerCount} */\n`,
  );
  console.info(
    `Disabled cross-request Next.js response-cache batcher joins in ${patchedMarkerCount} Worker bundle locations.`,
  );
}
