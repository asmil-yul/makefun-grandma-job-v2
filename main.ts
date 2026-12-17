// Explaining cloud work through a pantry picture a grandmother can hold onto.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Grandma, I look after invisible pantry shelves where companies keep their files; if one collapses at 3 a.m., they wake me.";
const words = entry.trim().split(/\s+/).length;
if (!entry.trim() || words > 25 || entry.length > 200) throw new Error(`entry invalid: ${words} words, ${entry.length} chars`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
