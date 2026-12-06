import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday ship lie: deploy on Friday night because nobody is around
// to see it break, and by Monday the incident has a new owner — so the
// only honest part of the deploy is the shrug at the end.
const setup = "Nobody's online Friday night to notice it break,";
const punchline = "and by Monday it's someone else's incident — ship it.";
const line = [setup, punchline].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
