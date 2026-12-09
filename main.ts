import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "For thirty years Grandpa wound the lighthouse clock at dusk; the night he died, the light kept turning on its own, and Grandma finally slept.";

if (entry.length < 1 || entry.length > 240) {
  throw new Error(`entry length ${entry.length} outside gate 1-240`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
