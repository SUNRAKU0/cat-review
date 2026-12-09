// Cat review entry: a cat's one-line review of its human's life choices,
// in the cat's voice. The program writes that single line to
// /output/entry.txt. Gate: 1 to 199 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "My human traded his twenties for a promotion and a mortgage. I traded nothing and own the warmest chair in the house.";

const botDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(botDir, "out");

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  console.error(
    `Invalid entry line: must be 1-199 characters and not only whitespace (got ${line.length}).`
  );
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
