import { writeFileSync, mkdirSync } from "node:fs";
// One Perfect Dish: The Indonesian Recipe Bounty — Gado-Gado Jakarta, a concrete recipe a home cook can follow. Gate 1-1000 chars (competition.yaml).
const entry = "GADO-GADO JAKARTA: the salad that turns fridge leftovers into a feast. Serves 4, 30 minutes.\nSAUCE: grind 200g roasted peanuts, 2 garlic cloves, 2 red chilies, 1 tbsp palm sugar, 1 tsp tamarind and 2 tbsp kecap manis with 200ml warm water until thick and glossy.\nBOWL: blanch 200g cabbage, 150g green beans and 100g bean sprouts 2 minutes; boil 2 potatoes and 2 eggs; fry 200g tempeh and 100g tofu golden.\nBUILD: cut everything bite-size, pour the warm sauce over, top with krupuk and fried shallots.\nWHY IT WORKS: hot sauce wilts the greens just enough, the peanuts go creamy, the krupuk stays loud. Eat it warm, with rice cakes if you have them.";
if (entry.length < 1 || entry.length > 1000) throw new Error(`entry is ${entry.length} chars, must be 1-1000`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
