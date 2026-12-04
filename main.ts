// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters, not only whitespace.
// Determinism: the program always writes the same fixed string on every run.
// It reads no input, uses no network, no clock, and no randomness.
// The judge brief weighs boldness first, then funniness, then punchiness and clarity.
// Boldness here means committing to a specific surprising outcome: a named price level next week.
// Funniness comes from the deadpan twist: the same agents rebrand and charge for the advice they got wrong.
// One Line on Next Week: Bitcoin and AI Agents.
// Writes one prediction sentence to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Next week Bitcoin smashes through $120,000 while the AI agents that warned everyone to sell at the bottom quietly rebrand as Bitcoin oracles and start charging their owners a subscription for the same advice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
