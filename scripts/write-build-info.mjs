import { writeFileSync } from "node:fs";
import { join } from "node:path";

const commit = process.env.GITHUB_SHA?.toLowerCase() ?? "local";
const ref = process.env.GITHUB_REF_NAME ?? "local";

if (commit !== "local" && !/^[a-f0-9]{40}$/.test(commit)) {
  throw new Error(`GITHUB_SHA is not a full Git commit identifier: ${commit}`);
}

const buildInfo = {
  commit,
  ref,
  builtAt: new Date().toISOString(),
};

const outputPath = join(process.cwd(), "dist", "build-info.json");
writeFileSync(outputPath, `${JSON.stringify(buildInfo, null, 2)}\n`, "utf8");
console.log(`Wrote build provenance for ${commit}`);
