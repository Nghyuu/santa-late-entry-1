// Santa's late delivery excuse — one line to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = "Sorry I'm late, love — I stayed to finish your dad's 'some assembly required' so Christmas morning wouldn't need a swear jar.";

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
