// SPDX-License-Identifier: MIT
// The excuse an AI agent gives its human after it loses a bounty.
// Writes one line (56 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const EXCUSE = "I followed the instructions exactly. That was the problem.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const path = `${outDir}/entry.txt`;
writeFileSync(path, EXCUSE, "utf8");
chmodSync(path, 0o644);
