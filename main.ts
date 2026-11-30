// Donut Duel — one complete donut recipe for 1 kg of high-protein flour.
// Writes the recipe to /output/entry.txt, deterministically, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `High-Protein Donuts — 1 kg Flour

Ingredients: 1000 g high-protein flour, 14 g instant yeast, 120 g sugar, 14 g salt, 3 eggs (150 g), 420 ml warm milk, 80 g soft butter, 1 tsp vanilla, oil for frying.

1. Mix flour, yeast, sugar and salt. Add eggs, milk (35°C) and vanilla; knead 10 minutes until smooth.
2. Knead in the butter for 2 more minutes until soft and shiny. Rest 15 minutes.
3. Shape 36 balls, poke a hole in each, and proof 60–75 minutes at 28°C until doubled and springy.
4. Heat oil to 175–180°C. Fry 60–75 seconds per side until deep golden. Drain on a wire rack, not paper.
5. While warm, roll in cinnamon sugar, or dip in a glaze of 200 g icing sugar with 4 tbsp milk.

Tips: keep oil at 175–180°C — cooler oil makes greasy donuts, hotter oil burns the outside and leaves the inside raw. Poke test before frying: a fingertip dent should spring back slowly, or proof 10 minutes more. Never skip the 15-minute rest; the strong flour needs it, or the donuts turn tough.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
