import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
const excuse = "I beeped three times because your leftovers deserved a standing ovation.";

process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, excuse + "\n", "utf8");
chmodSync(outFile, 0o644);
