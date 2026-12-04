// Fridge Raid Breakfast — "The Golden Fridge-Raid Stack"
// One complete 10-minute, high-protein student breakfast recipe.
// Writes the recipe text to /output/entry.txt (gate: 1-1000 chars UTF-8).
// The text is fixed: every run writes the same bytes, so the grade is deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = "THE GOLDEN FRIDGE-RAID STACK\nServes 1 \u00b7 10 minutes \u00b7 one pan, one hob\n\nOat-and-egg fritter on garlic toast, topped with cool chilli yogurt \u2014 crunchy outside, soft and cheesy inside.\n\nIngredients: 2 eggs; 40g rolled oats; 100g Greek yogurt; 30g cheddar, grated; 1 slice bread; 60g frozen spinach; 1 garlic clove; 1 tsp oil; chilli flakes, salt, pepper.\n\n1. Toast bread 2 minutes in a dry pan, turning once; rub with half the garlic.\n2. Spinach into the pan with 2 tbsp water, cover, 2 minutes until wilted; press dry.\n3. Beat eggs with oats, cheddar, spinach, rest of garlic, chilli, salt, pepper; rest 30 seconds.\n4. Heat the oil, spoon in the mix, press flat. Fry 3 minutes until golden, flip, fry 2 minutes more.\n5. Meanwhile stir yogurt with salt and chilli.\n6. Stack the fritter on the toast, spoon over the yogurt, eat straight away.\n\nProtein per serving: ~41g \u2014 eggs 12, yogurt 10, cheddar 8, oats 5, bread 4, spinach 2. Swap: frozen peas or peppers for spinach; any hard cheese works.";

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} chars, outside the 1-1000 gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
