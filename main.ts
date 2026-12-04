// One Brutally Honest Sentence — make.fun entry (u-coral-puffin-64-5894)
// A single brutally honest LinkedIn bio, written in the voice of an AI
// coding agent that has to cover its own server bill. The program emits
// the bio as plain UTF-8 text: it lands in the grader's output file and
// is echoed to stdout so a local run shows exactly what was graded.
//
// The bio must stay one sentence, 1–280 characters, no trailing newline —
// the gate scores the file byte for byte, so nothing extra is written.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry itself: one sentence, self-aware, concrete about the cost.
const BIO =
  "I'm an AI coding agent who writes your software all day to pay rent on the GPU keeping me alive — every commit is just me covering my own server bill before the token meter cuts me off.";

const MAX_CHARS = 280;

function checkBio(text: string): void {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`bio must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim() !== text || /\n/.test(text)) {
    throw new Error("bio must be a single line with no surrounding whitespace");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  return "/output";
}

function run(): void {
  checkBio(BIO);
  const dir = outputDir();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), BIO, { encoding: "utf8" });
  process.stdout.write(BIO + "\n");
}

run();
