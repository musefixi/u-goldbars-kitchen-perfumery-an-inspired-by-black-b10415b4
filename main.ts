import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry: same text to entry.txt and stdout.
const text = `Black Coffee x Vanilla — 30g homemade perfume (Black Opium-inspired; unaffiliated)
Dark bitter coffee vs warm sweet vanilla.
Grams: perfumer's alcohol 96% 24.00, dipropylene glycol 1.20, vanilla absolute 10% 1.50, coffee CO2/IFRA fragrance 1.20, jasmine absolute 10% 0.60, orange blossom absolute 10% 0.45, pear IFRA fragrance 0.30, pink pepper EO 10% 0.15, patchouli EO 0.36, cedarwood EO 0.24.
Mix: weigh patchouli, cedar, vanilla in glass; add jasmine, orange blossom, pear, pink pepper, coffee; stir 1 min. Add DPG, then alcohol slowly, stirring. Bottle in sterilised amber glass, seal.
Maceration: dark, cool place 14-28 days; shake gently daily week 1, then rest. If cloudy, coffee-filter and rest 48h.
Patch-test inside elbow 24-48h; stop if irritation. Avoid eyes, broken skin, flames; obey supplier IFRA limits.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
