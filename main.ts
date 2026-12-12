import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const tip =
  "Tip: Charge to 100% before calling Dad; he answers on ring nine and retells 1987 until your battery begs at 1%.";

if (tip.length < 1 || tip.length > 160) throw new Error("tip length out of gate");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tip + "\n", "utf8");
console.log(`wrote entry.txt beside ${here}`);
