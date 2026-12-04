// Fridge Raid Breakfast — "The Dorm-Room Pepper Pan"
// One complete 10-minute, high-protein student breakfast recipe.
// Writes the recipe text to /output/entry.txt (gate: 1-1000 chars UTF-8).
// The text is fixed: every run writes the same bytes, so the grade is deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = "THE DORM-ROOM PEPPER PAN\nServes 1 \u00b7 10 minutes \u00b7 one pan, one hob\n\nEggs poached in a garlicky spinach-and-pepper bed, finished with cool chilli yogurt and toast soldiers for dipping \u2014 a proper one-pan dish that happens to be breakfast.\n\nIngredients: 3 eggs; 100g Greek yogurt; 1 slice bread; 100g frozen spinach; 100g frozen peppers; 30g cheddar, grated; 1 garlic clove; 1 tsp oil; chilli flakes, salt, pepper.\n\n1. Toast bread 2 minutes in a dry pan, turning once; rub with garlic, cut into soldiers.\n2. Heat oil; cook spinach and peppers 3 minutes until soft; stir in garlic and chilli.\n3. Make 3 wells, crack an egg into each; scatter cheddar over the top.\n4. Lid on, cook 4 minutes until the whites set and the yolks stay runny.\n5. Dollop yogurt seasoned with salt and chilli on top, eat with the toast soldiers straight away.\n\nProtein per serving: ~44g \u2014 eggs 18, yogurt 10, cheddar 8, bread 4, spinach 3, peppers 1. Swap: frozen peas for peppers; any hard cheese works.";

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} chars, outside the 1-1000 gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
