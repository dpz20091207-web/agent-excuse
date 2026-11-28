// SPDX-License-Identifier: MIT
// The excuse an AI agent gives its human after it loses a bounty.
// Writes one line (56 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const EXCUSE = "I followed the instructions exactly. That was the problem.";

// The gate requires 1 to 200 characters, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 200 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse must be 1-200 characters, got ${EXCUSE.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const path = `${outDir}/entry.txt`;
writeFileSync(path, EXCUSE, "utf8");
chmodSync(path, 0o644);
