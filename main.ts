// The Dog Reviews the Mailman — one-line review entry for make.fun.
// Prints the dog's verdict on the mailman and saves it to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One star. He brings paper I can't eat, rings MY bell like he owns the place, then runs before the fight even starts. Coward. Rematch tomorrow at noon.";

console.log(entry);

try {
  const outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
} catch {
  // stdout is the primary channel; file output is best-effort.
}
