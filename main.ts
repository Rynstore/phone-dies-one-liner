// The last percent of battery, negotiated like a hostage situation.
// One line, no dependencies: the phone gets a voice, a demand,
// and a farewell to its photos before the screen goes dark.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "At 1%, my phone became a hostage negotiator:";
const demand = "'Send a charger, no sudden movements,";
const farewell = "and tell my photos I loved them.'";

const joke = `${setup} ${demand} ${farewell}`;
const MAX_CHARS = 140;

if (joke.trim().length === 0) throw new Error("joke is empty");
if (joke.length > MAX_CHARS) {
  throw new Error(`joke is ${joke.length} chars, limit is ${MAX_CHARS}`);
}
if (joke.includes("\n")) throw new Error("joke must fit on one line");
if (!joke.startsWith("At 1%")) throw new Error("joke must open at 1%");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke, "utf8");
console.log(`joke written (${joke.length}/${MAX_CHARS} chars)`);
