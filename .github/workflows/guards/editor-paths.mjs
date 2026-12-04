// DEC-389, condition 1: the website editor (Decap CMS) commits straight to main, and may change only
// the website's content (content/ and public/ folders below). This check fails any editor commit that touches anything else.
//
// Which commits are the editor's: those whose message starts with the prefix set in the editor's
// config.yml (commit_messages), or whose author or committer is one of the editor identities below
// (filled in from the live proof, once the GitHub App exists). It catches a misconfigured or faulty
// editor. A commit made with a stolen editor token can carry any name and message, so the check is a
// detector, not a lock: see SECURITY.md, "Website editor".
//
// Lives under .github/workflows/ (the editor's app cannot change it) and uses Node built-ins only.
import { pathToFileURL } from "node:url";
import { listCommits, rangeArgs, rangeFromEnv } from "./commits.mjs";

export const ALLOWED = [
  "content/insights/",
  "content/categories/",
  "content/authors/",
  "public/insights/",
  "public/authors/",
];

export const EDITOR = {
  messagePrefix: "Website editor:",
  // Author or committer names or emails the editor's commits carry; lower case.
  identities: /** @type {string[]} */ ([]),
};

export function isEditorCommit(commit, editor = EDITOR) {
  if (commit.message.startsWith(editor.messagePrefix)) return true;
  const ids = [commit.authorName, commit.authorEmail, commit.committerName, commit.committerEmail].map((s) => s.toLowerCase());
  return editor.identities.some((id) => ids.includes(id.toLowerCase()));
}

export function isAllowedPath(path, allowed = ALLOWED) {
  return !path.split("/").includes("..") && allowed.some((prefix) => path.startsWith(prefix));
}

/** The editor commits that break the rule, each with what it did wrong. */
export function violations(commits, { editor = EDITOR, allowed = ALLOWED } = {}) {
  const found = [];
  for (const commit of commits) {
    if (!isEditorCommit(commit, editor)) continue;
    const problems = [];
    // The editor never merges (simple mode); a merge could carry any change.
    if (commit.parents > 1) problems.push("it is a merge commit");
    for (const { path } of commit.files) if (!isAllowedPath(path, allowed)) problems.push(path);
    if (problems.length) found.push({ sha: commit.sha, subject: commit.message.split("\n")[0], problems });
  }
  return found;
}

function main() {
  const commits = listCommits(rangeArgs(rangeFromEnv()));
  const editorCommits = commits.filter((c) => isEditorCommit(c)).length;
  const found = violations(commits);
  console.log(`Checked ${commits.length} commit(s); ${editorCommits} from the website editor.`);
  if (!found.length) return;
  console.log(`\nThe website editor may change only: ${ALLOWED.join(", ")}`);
  for (const v of found) {
    console.log(`\n${v.sha.slice(0, 8)} ${v.subject}`);
    for (const p of v.problems) console.log(`  not allowed: ${p}`);
  }
  process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
