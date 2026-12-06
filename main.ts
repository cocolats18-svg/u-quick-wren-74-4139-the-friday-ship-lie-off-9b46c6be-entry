import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Nobody's online Friday night to notice it break, and by Monday it's someone else's incident — ship it.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
