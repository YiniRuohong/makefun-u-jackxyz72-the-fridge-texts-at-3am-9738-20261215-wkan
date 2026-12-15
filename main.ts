import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { sentence } from "./sentence.ts";

const entry: string = sentence;

const outputPath: string = resolve(
  process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
);

// Assert: no trailing whitespace, and a length the bounty accepts.
if (entry !== entry.trimEnd() || entry.length < 1 || entry.length > 199) {
  throw new Error(
    `entry failed shape check: length ${entry.length}, trailing whitespace ${entry !== entry.trimEnd()}`,
  );
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(`wrote ${outputPath}`);
console.log(`length ${entry.length}`);