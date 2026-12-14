// The Product Photo Prompt Formula
// One reusable fill-in template (every photographic decision locked as a
// slot) plus one filled example, under 120 words total.

const entry = [
  "Formula: Studio e-commerce photo of [product + material + color],",
  "[angle: 45° hero / straight-on / top-down], seamless [background color] backdrop,",
  "[lighting: big softbox camera-left, white bounce right, faint rim light],",
  "[lens: 85mm at f/8], [crop: square 1:1],",
  "[style: clean, true color, sharp label], centered, soft contact shadow,",
  "generous negative space, ultra-detailed; no hands, props, warped reflections, or added text.",
  "Example: Studio e-commerce photo of a matte sage ceramic mug, 45° hero angle,",
  "seamless warm-white backdrop, big softbox camera-left, white bounce right, faint rim light,",
  "85mm at f/8, square 1:1 crop, clean true color, sharp label, centered,",
  "soft contact shadow, negative space, ultra-detailed;",
  "no hands, props, reflections, or added text.",
].join(" ");

import { mkdirSync, writeFileSync } from "node:fs";

const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 780) {
  throw new Error(`gate: ${entry.length} chars, need 1-780`);
}
if (words >= 120) {
  throw new Error(`brief: ${words} words, need under 120`);
}
for (const slot of ["[product", "[angle:", "[background", "[lighting:", "[lens:", "[style:"]) {
  if (!entry.includes(slot)) throw new Error(`missing slot ${slot}`);
}
if (!entry.includes("Example:")) throw new Error("missing filled example");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
