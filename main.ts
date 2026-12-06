// Bitcoin Closing Price on 7 December — make.fun program/v1 entry.
//
// The program copies the fixed one-line price call from entry.txt next to
// this script into the grader's output file. It does no network access and
// no arithmetic: the call itself is the entry, so both sandbox runs must
// produce byte-identical output.
import { chmodSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

// Read the entry exactly as stored, with no trimming or reformatting.
const call = readFileSync(sourcePath, "utf8");

// Gate mirror: the competition requires 1–240 characters of real text.
const chars = [...call].length;
if (chars < 1 || chars > 240 || call.trim().length === 0) {
  throw new Error(`entry.txt must hold 1-240 characters of text, got ${chars}`);
}

// Exactly one price figure may appear in the call; a second figure would
// read as a second guess, so refuse to emit anything ambiguous or hedged.
const figures = call.match(/\$[\d,]+(?:\.\d+)?/g) ?? [];
if (figures.length !== 1) {
  throw new Error(`expected exactly one price figure, found ${figures.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, call, { encoding: "utf8", mode: 0o644 });
// Set the mode explicitly: the process umask would otherwise strip bits.
chmodSync(outPath, 0o644);
