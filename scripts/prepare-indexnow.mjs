import { readdirSync, lstatSync, writeFileSync } from "node:fs";

// Only materialize the existing public IndexNow placeholder in the deployment workspace.
if (process.env.VERCEL === "1") {
  const dir = new URL("../public/", import.meta.url);
  const candidates = readdirSync(dir).filter(name => /^[a-zA-Z0-9-]{32}\.txt$/.test(name));
  if (candidates.length === 1) {
    const file = new URL(candidates[0], dir);
    const info = lstatSync(file);
    if (info.isFile() && info.size === 0) writeFileSync(file, candidates[0].slice(0, -4), "utf8");
  }
}
