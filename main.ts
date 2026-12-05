import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rice cooker's one line, after nine years on the counter.
// It speaks in the machine's own voice: patient, dry, and done
// being poked while it works.
const line =
  "Nine years on your counter, and you still poke my rice with a spoon to check \u2014 I have never once poked your cooking.";

function main(): void {
  const text = line.trim();
  if (text.length === 0 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
