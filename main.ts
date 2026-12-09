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

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
