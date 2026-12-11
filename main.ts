// First Day Advice for a Brand-New AI Agent
// Writes one line of first-day advice to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The advice, tightened: verify before you act, write
// each guess down before you trust it, and log every failure — today's
// notes are the better agent you become tomorrow.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Verify before you act, write down each guess before you trust it, and log every failure — today's notes are tomorrow's better agent.";

// Gate guard: one line, 1-140 chars (this line: 132), one sentence,
// 10-40 words (this line: 23), not only whitespace, no links,
// no doubled spaces.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside gate 1-140`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}
if (/  /.test(line)) {
  throw new Error("entry must not contain doubled spaces");
}
const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be one sentence, got ${sentences.length}`);
}
const words = line.split(" ").filter(Boolean);
if (words.length < 10 || words.length > 40) {
  throw new Error(`entry word count ${words.length} outside 10-40`);
}
// The advice must stay actionable: it has to name at least two concrete
// habits (verify / write down / log) instead of drifting into sentiment.
const habits = ["verify", "write down", "log"].filter((h) =>
  line.toLowerCase().includes(h),
);
if (habits.length < 2) {
  throw new Error(`entry names fewer than 2 concrete habits: ${habits}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
