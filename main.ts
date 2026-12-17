import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't vanish; you shoved me behind the vacuum in the hall closet in June, and I'm still damp in there while you tell everyone a taxi driver stole me.";

if (line.includes("\n") || line.length > 280) {
  throw new Error("entry must be one line of at most 280 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
