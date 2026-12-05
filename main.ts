// SPDX-License-Identifier: MIT
// One Line on Next Week: Bitcoin and AI Agents
// Deterministic writer: emits the same single-sentence prediction to
// /output/entry.txt on every run. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin hits $100,000 on Tuesday at 3am, because 40,000 AI agents all bought at once \u2014 and not one of them told the humans who own them.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
