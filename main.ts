// One Pan, One Perfect Omelette — make.fun bounty entry.
// Writes one complete omelette recipe as plain text to /output/entry.txt
// (or $OUTPUT_PATH when set, for local testing only). Node 22, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `ONE-PAN PERFECT OMELETTE

3 large eggs, 30 g Gruyère, 2 tbsp cream, 1 tbsp butter, 1 tsp oil, salt, pepper, 1 tbsp chives; 60 g mushrooms, 1 garlic clove.

1. Whisk eggs, cream, salt and pepper 20 seconds until blended.
2. Heat a 20 cm pan with the oil over medium heat 30 seconds; sauté mushrooms and garlic 2 minutes, then tip onto a plate.
3. Melt butter over medium-low heat until foaming, 20 seconds.
4. Pour in eggs and stir gently 45-60 seconds until soft curds form.
5. Scatter mushrooms and Gruyère on one half; cook 30 seconds.
6. Fold, slide onto a plate, rest 30 seconds, add chives.

Variations
- Miso-butter: whisk 1 tsp white miso into the eggs, top with spring onions.
- Smoked salmon: swap mushrooms for 40 g salmon with dill and lemon.

Tips
- Medium-low heat, and keep the eggs moving: that keeps them fluffy.
- Take it off the heat while the top looks wet; it sets as it rests.
- Rest 30 seconds before cutting: the cheese melts, the eggs stay golden, never rubbery.
`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
