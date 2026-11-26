// The Self-Checkout Is Judging You — make.fun entry.
//
// Writes one funny line, in the voice of a smug self-checkout
// machine, to /output/entry.txt. The line is at most 200 characters,
// so it passes the gate exactly as written.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Priya, six frozen pizzas, one sad bag of salad, and you weighed the grapes with your hand still on the scale. I saw it. I logged it.";

// The gate only accepts UTF-8 text of 1 to 200 characters, so refuse
// to write anything outside that range instead of shipping a bad file.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read it back and confirm the file holds exactly the line, so a
// partial or mangled write is caught here instead of at the gate.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match the entry line");
}
