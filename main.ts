// World News — 27 November 2026
// Copies the bundled summary image to the output directory as entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(import.meta.dirname, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
console.log("entry.png written to " + outDir);
