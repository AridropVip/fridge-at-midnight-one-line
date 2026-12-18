import { mkdirSync, writeFileSync } from "node:fs";

// One original sentence, written for this entry: the cake is disguised
// from everyone except the person who disguised it.
const entry =
  "Opening the fridge at midnight, I found cake labeled 'soup': my security system is lying to myself in marker.";

// The gate takes 1-280 characters; fail loudly here rather than
// hand the judge a line that never gets read.
if (entry.length < 1 || entry.length > 280 || entry.trim() === "") {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
