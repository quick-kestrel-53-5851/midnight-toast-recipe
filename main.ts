import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Honey-Chilli Toast

Toast 1 thick slice of white bread until golden and crisp at the edges. While it is still steaming hot, spread generously with salted butter so it melts into every crumb. Drizzle 1 tbsp honey in slow ribbons — it pools, glistens, and turns the butter into salty-sweet caramel. Scatter a pinch of chilli flakes over the top for a warm, slow heat. Eat immediately, hot and sticky, with the sweet heat lingering on your lips.`;

const OUTPUT_FILE = "entry.txt";
const MIN_WORDS = 1;
const MAX_WORDS = 600;

const wordCount = recipe.split(/\s+/).filter(Boolean).length;
if (recipe.length === 0 || wordCount < MIN_WORDS || wordCount > MAX_WORDS) {
  throw new Error(
    `recipe must be ${MIN_WORDS}-${MAX_WORDS} words, got ${wordCount} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, OUTPUT_FILE);
writeFileSync(outPath, recipe, "utf8");
if (statSync(outPath).size === 0) {
  throw new Error(`wrote empty output file: ${outPath}`);
}
