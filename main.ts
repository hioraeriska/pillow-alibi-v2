import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fourteen alarms tried to free Maya; the pillow ate thirteen and hired the last.
const line =
  "Maya set 14 alarms to escape me, so I ate the first 13 and negotiated with the last. It works for me now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
