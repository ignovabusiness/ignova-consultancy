// The commits a push or pull request brings, for the guards in guards.yml (DEC-389).
//
// This file lives under .github/workflows/ on purpose. The website editor's GitHub App has no
// Workflows permission, so a commit made with its token cannot change this file or the workflow
// that runs it. Node built-ins only: the editor-path job runs without `npm ci`, so changing
// package.json or the lockfile cannot change what it runs.
import { execFileSync } from "node:child_process";

const ZERO = /^0+$/;

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
}

function isCommit(sha, cwd) {
  try {
    git(["cat-file", "-e", `${sha}^{commit}`], cwd);
    return true;
  } catch {
    return false;
  }
}

/**
 * The rev-list arguments for the commits a push or pull request brings.
 * A pull request: base..head. A push: before..after. A new branch, or a push whose old commit is not
 * in the history (a force push): every commit no other branch on the remote has.
 */
export function rangeArgs({ before, after, branch }, cwd) {
  if (before && !ZERO.test(before) && isCommit(before, cwd)) return [`${before}..${after}`];
  return [after, "--not", `--exclude=refs/remotes/origin/${branch}`, "--remotes=origin"];
}

/** Each commit in the range, oldest first, with its identity, parents, message and changed paths. */
export function listCommits(revArgs, cwd) {
  const shas = git(["rev-list", "--reverse", ...revArgs], cwd).split("\n").filter(Boolean);
  return shas.map((sha) => {
    const [authorName, authorEmail, committerName, committerEmail, parents, ...message] = git(
      ["show", "-s", "--format=%an%x00%ae%x00%cn%x00%ce%x00%P%x00%B", sha], cwd,
    ).split("\0");
    // Every path the commit adds, changes or deletes; renames as a delete and an add, so both ends count.
    const changes = git(["diff-tree", "--root", "--no-commit-id", "-r", "-m", "--no-renames", "--name-status", "-z", sha], cwd)
      .split("\0").filter(Boolean);
    const files = [];
    for (let i = 0; i + 1 < changes.length; i += 2) files.push({ status: changes[i], path: changes[i + 1] });
    return {
      sha, authorName, authorEmail, committerName, committerEmail,
      parents: parents.split(" ").filter(Boolean).length,
      message: message.join("\0").trim(),
      files,
    };
  });
}

/** The range from the Actions environment (set by guards.yml). */
export function rangeFromEnv(env = process.env) {
  return { before: env.GUARD_BEFORE ?? "", after: env.GUARD_AFTER || "HEAD", branch: env.GUARD_BRANCH ?? "" };
}
