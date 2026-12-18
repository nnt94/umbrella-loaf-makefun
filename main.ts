// The Umbrella Loaf
// Entry for make.fun "One Image: A Friendly Robot Trying to Bake Bread".
// Writes the picture held in this repository to /output/entry.png.
// Deterministic: the same bytes on every run, and no network access.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The scene: flour rains through the kitchen, and the tiny robot shelters
// under its giant lopsided sourdough loaf, holding it overhead like an
// umbrella, grinning proudly from underneath while the flour piles on top.
const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— the umbrella loaf");
