// The 2027 Chaos Forecast Open — entry program.
//
// Writes one forecast line (at most 140 characters) to entry.txt in the
// output directory. The line is a fixed, hand-sharpened sentence: a concrete
// street-level scene of the 2027 economic crisis, with a price, a closed
// factory and a queue — the kind of picture a judge can see in one hearing.
//
// The program is deterministic: it always writes the same line, so the two
// grading runs produce byte-identical output.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The forecast line. 123 characters: a price (bread = a day's wage), a job
// shock (the padlocked factory gate) and a queue past a shuttered bank —
// prices, jobs and credit in one photographed scene.
const LINE =
  "In 2027, bread costs a day's wage, the factory gate is padlocked, and the queue for rice stretches past the shuttered bank.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
