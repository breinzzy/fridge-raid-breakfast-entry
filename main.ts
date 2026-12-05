// Fridge Raid Breakfast — "The Walk-to-Class Melt"
// One complete 10-minute, high-protein student breakfast recipe.
// Writes the recipe text to /output/entry.txt (gate: 1-1000 chars UTF-8).
// The text is fixed: every run writes the same bytes, so the grade is deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = "THE WALK-TO-CLASS MELT\nServes 1 \u00b7 10 minutes \u00b7 one pan, one hob\n\nA golden grilled sandwich \u2014 eggy bread, melted cheddar, garlicky spinach \u2014 with cool chilli yogurt to dip. Made to eat with one hand on the way to a 9am lecture.\n\nIngredients: 2 eggs; 100g Greek yogurt; 2 slices bread; 30g cheddar, grated; 60g frozen spinach; 1 garlic clove; 1 tsp oil; chilli flakes, salt, pepper.\n\n1. Spinach into a dry pan with 2 tbsp water, cover, 2 minutes; press dry.\n2. Beat both eggs; stir half with spinach, cheddar, half the garlic, chilli, salt, pepper.\n3. Heat oil; pour the egg mix in, fry 2 minutes until set, fold in half.\n4. Dip both bread slices in the remaining beaten egg; lay the folded omelette between them.\n5. Fry 2 minutes a side until golden and the cheese melts.\n6. Stir yogurt with salt, chilli and the rest of the garlic; dip and eat on the move.\n\nProtein per serving: ~40g \u2014 eggs 12, yogurt 10, cheddar 8, bread 8, spinach 2. Swap: frozen peas for spinach; any hard cheese works.";

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} chars, outside the 1-1000 gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
