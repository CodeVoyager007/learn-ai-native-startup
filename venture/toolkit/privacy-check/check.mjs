// Looks for phone numbers, emails, CNICs and bank accounts in the files you are about to commit.
//   node venture/toolkit/privacy-check/check.mjs            the staged files, as they would be committed
//   node venture/toolkit/privacy-check/check.mjs FILE ...   these files, staged or not
// It uses the app's own rules, so both always look for the same things. It says where, never what.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { findPersonal } from "../../product/src/platform/context.ts";

/** Addresses that can never be a person's: names kept for examples, and git's own. */
const NOBODY = /@(?:[\w-]+\.)*(?:example\.(?:com|org|net)|[\w-]+\.(?:invalid|test|example))$|^git@/i;
/** Write this on a line to say that you looked, and what is there is made up. */
export const LOOKED = "privacy-check: made up";

export function check(text) {
  return text.split("\n").flatMap((line, i) =>
    line.includes(LOOKED) ? [] : findPersonal(line)
      .filter(({ label, start, end }) => !(label === "email" && NOBODY.test(line.slice(start, end))))
      .map(({ label }) => ({ line: i + 1, label })));
}

const git = (...args) => execFileSync("git", args, { maxBuffer: 256 * 1024 * 1024 });

/** What is staged, not what is on the disk: the two can differ. */
export function stagedFiles() {
  const names = git("diff", "--cached", "--name-only", "-z", "--diff-filter=d").toString().split("\0").filter(Boolean);
  return names.map((name) => ({ name, bytes: git("cat-file", "blob", git("ls-files", "--stage", "-z", "--", `:/${name}`).toString().split(" ")[1]) }));
}

export function report(files) {
  const lines = [];
  let skipped = 0;
  for (const { name, bytes } of files) {
    if (bytes.includes(0)) skipped += 1;
    else for (const { line, label } of check(bytes.toString("utf8"))) lines.push(`${name}:${line}  looks like: ${label}`);
  }
  const about = `${files.length} files looked at${skipped > 0 ? `, ${skipped} skipped because they are pictures or other binary files` : ""}.`;
  const reminder = "It can't find a person's name, a CNIC without dashes, or anything in a picture. Read your changes too.";
  return {
    found: lines.length,
    text: [...lines, ...(lines.length > 0 ? ["", `${lines.length} found. Take them out, or if one is made up, write "${LOOKED}" on its line.`] : ["Nothing found."]), about, reminder].join("\n"),
  };
}

if (import.meta.main) {
  const given = process.argv.slice(2);
  const { found, text } = report(given.length > 0 ? given.map((name) => ({ name, bytes: readFileSync(name) })) : stagedFiles());
  console.log(text);
  process.exitCode = found > 0 ? 1 : 0;
}
