import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "PC LOAD LETTER? After 9,000 pages of your 'final_v7_REAL_final' reports, I jammed on purpose. The thumping was just me applauding your proofreading.";
const sourceUrl = import.meta.url;
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = `${outputDirectory}/entry.txt`;

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(entryPath, `${line}\n`, "utf8");

const characterCount = readFileSync(entryPath, "utf8").trim().length;
if (characterCount === 0 || characterCount > 240) {
  throw new Error(
    `Competition gate failed for ${entryPath} (${sourceUrl}): expected 1–240 characters, received ${characterCount}.`,
  );
}
