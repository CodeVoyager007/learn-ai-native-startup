// node --test venture/toolkit/privacy-check/check.test.mjs
// Every number is built here, so this file has nothing in it that looks like a person's.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { check, LOOKED, report } from "./check.mjs";

const n = (digit, times) => String(digit).repeat(times);
const MADE_UP = {
  phone: `0345-${n(3, 7)}`,
  CNIC: `${n(4, 5)}-${n(2, 7)}-${n(1, 1)}`,
  "bank account": `PK${n(3, 2)}DEMO${n(4, 16)}`,
  email: ["someone", "shop-mail.pk"].join("@"),
};

test("finds each kind, and says where but never what", () => {
  for (const [label, value] of Object.entries(MADE_UP)) {
    const text = `first line\nsecond ${value} line\n`;
    assert.deepEqual(check(text), [{ line: 2, label }]);
    const said = report([{ name: "notes.md", bytes: Buffer.from(text) }]);
    assert.equal(said.found, 1);
    assert.match(said.text, /notes\.md:2/);
    assert.ok(!said.text.includes(value), label);
  }
});

test("leaves example addresses, dates, batches and amounts alone", () => {
  const fine = [["owner", "example.com"].join("@"), ["git", "github.com"].join("@"), "2026-12-28", `Batch B-03${n(1, 9)}X`, "Rs 1,250.00", `barcode 896${n(4, 10)}`];
  assert.deepEqual(check(fine.join("\n")), []);
});

test("skips a line only when it says that someone looked", () => {
  assert.deepEqual(check(`${MADE_UP.phone} // ${LOOKED}`), []);
  assert.equal(check(`${MADE_UP.phone} // made up`).length, 1);
});

test("reads what is staged, not what is on the disk, and stops with an error code", () => {
  const folder = mkdtempSync(join(tmpdir(), "privacy-check-"));
  const git = (...args) => execFileSync("git", args, { cwd: folder });
  const run = () => spawnSync(process.execPath, [fileURLToPath(new URL("./check.mjs", import.meta.url))], { cwd: folder, encoding: "utf8" });
  try {
    git("init", "-q");
    writeFileSync(join(folder, "two words.md"), `call ${MADE_UP.phone}\n`);
    writeFileSync(join(folder, "picture.bin"), Buffer.from([1, 0, 2]));
    git("add", ".");
    writeFileSync(join(folder, "two words.md"), "cleaned on the disk only\n");
    const bad = run();
    assert.equal(bad.status, 1, bad.stderr);
    assert.match(bad.stdout, /two words\.md:1 {2}looks like: phone/);
    assert.match(bad.stdout, /1 skipped/);
    git("add", ".");
    const good = run();
    assert.equal(good.status, 0, good.stderr);
    assert.match(good.stdout, /Nothing found/);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
