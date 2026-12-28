# privacy-check

Looks for phone numbers, emails, CNICs and bank accounts in the files you are about to commit. It uses the app's own rules (`venture/product/src/platform/context.ts`).

## How to run it

1. Stage your files.
2. From the top folder of the project: `node venture/toolkit/privacy-check/check.mjs`
3. "Nothing found" means go on to reading your changes. Otherwise it names the file and line, never the number itself.

For files that are not staged, add their names: `node venture/toolkit/privacy-check/check.mjs notes.md`

If something it found is made up, write `privacy-check: made up` on that line.

## What it can't do

- It can't find a person's name, a CNIC without dashes, or anything in a picture.
- It does not run by itself. You run it before every commit.
- It is a second check beside reading your changes, never instead of it.

Its own test: `node --test venture/toolkit/privacy-check/check.test.mjs`
