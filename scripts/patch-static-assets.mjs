import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("out");
const files = [];

async function collect(directory, relative = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const child = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.isDirectory())
      await collect(path.join(directory, entry.name), child);
    else files.push(child);
  }
}

await collect(outputDirectory);
const redirects = new Map();
for (const file of files) {
  const segments = file.split("/");
  const segmentIndex = segments.findIndex((segment) =>
    segment.startsWith("__next."),
  );
  if (segmentIndex < 0) continue;

  const route = segments.slice(0, segmentIndex);
  const rscSegments = segments.slice(segmentIndex);
  const flattenedRscPath = `${rscSegments[0]}${rscSegments.length > 1 ? `.${rscSegments.slice(1).join(".")}` : ""}`;
  const requestPath = `/${[...route, flattenedRscPath].join("/")}`;
  redirects.set(requestPath, `/${file}`);
}

const redirectFile = path.join(outputDirectory, "_redirects");
const contents = [...redirects]
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([source, destination]) => `${source} ${destination} 200`)
  .join("\n");
await writeFile(redirectFile, contents ? `${contents}\n` : "");
console.info(`Mapped ${redirects.size} static App Router navigation payloads.`);
