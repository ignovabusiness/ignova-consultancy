#!/usr/bin/env node
/**
 * Writes out/version.txt, so anyone can see which code a deployment was built from (DEC-404, control (c)):
 *   team-commit  the team repository's commit the build came from: from release.json in a release (the Release
 *                workflow of the live repository writes it), else the commit Cloudflare built (a preview), else
 *                "local"
 *   build-commit the commit Cloudflare built: CF_PAGES_COMMIT_SHA on Pages, WORKERS_CI_COMMIT_SHA on Workers Builds
 *                (plan B, DEC-406), or "local"
 * The team's outside check compares team-commit with the release the Product Manager announced. Run last by
 * `npm run build`. Never contains a setting or a secret: commit IDs only.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHA = /^[0-9a-f]{40}$/;

/** The text of version.txt for a build's environment and its release.json, if any. */
export function versionText(env = process.env, release = null) {
  const built = [env.CF_PAGES_COMMIT_SHA, env.WORKERS_CI_COMMIT_SHA].find((v) => SHA.test(v ?? "")) ?? "local";
  const team = release && SHA.test(release.teamCommit ?? "") ? release.teamCommit : built;
  return `team-commit ${team}\nbuild-commit ${built}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = path.join(ROOT, "release.json");
  const release = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;
  writeFileSync(path.join(ROOT, "out", "version.txt"), versionText(process.env, release));
}
