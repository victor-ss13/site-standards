// Compiles every .scss under snippets/ in memory: nothing is written.
// Part of `npm run check`. It catches syntax errors, unresolved @use and unknown mixins,
// not a misspelled custom property or class name.
import { readdirSync } from "node:fs";
import path from "node:path";
import { compile } from "sass";

const ROOT = "snippets";

const files = readdirSync(ROOT, { recursive: true })
  .filter((file) => file.endsWith(".scss"))
  .map((file) => path.join(ROOT, file));

if (files.length === 0) throw new Error(`No .scss file found under ${ROOT}/`);

let failed = 0;
for (const file of files) {
  try {
    compile(file);
  } catch (error) {
    failed += 1;
    console.error(`${file}\n${error.message}\n`);
  }
}

if (failed > 0) {
  console.error(`SCSS: ${failed} of ${files.length} files failed.`);
  process.exit(1);
}

console.log(`SCSS: ${files.length} files compile.`);
