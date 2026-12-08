// The Office One-Liner Open — one sharp office joke, written to /output/entry.txt
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "At 8:52 on Tuesday the office espresso machine died mid-order, so the intern " +
  "started a spreadsheet tracking who cried first, and legal is already on row twelve.";

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${JOKE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The grader reads outputs as another user, so force world-readable modes
// regardless of the process umask (a 0640 file fails as "not readable").
chmodSync(outDir, 0o755);
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, JOKE, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
