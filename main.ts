import { mkdirSync, writeFileSync } from "node:fs";

// One original sentence, written for this entry: the cake is disguised
// from everyone except the person who disguised it.
const entry =
  "Opening the fridge at midnight, I found cake labeled 'soup': my security system is lying to myself in marker.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
