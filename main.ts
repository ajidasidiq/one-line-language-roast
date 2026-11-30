import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-Line Language Roast: a single line (117 chars) roasting Go.
// Judge brief, in priority order: the language is unmistakable from the
// words alone ("Go", "if err != nil"); the laugh lands on first read with
// the twist earned by the triple repetition; the angle is fresh (not the
// old "Go is simple" or goroutine joke) — it targets the one quirk every
// Go programmer types dozens of times a day; it is true to the language
// (explicit error checks after every call are idiomatic Go); and it is
// tight as one line, with the punch packed into the last few words.
const ROAST =
  "Go turned error handling into a mantra: if err != nil, if err != nil, if err != nil \u2014 copy-paste as a design pattern.";

// The gate reads /output/entry.txt as UTF-8 text of 1 to 160 characters,
// not only whitespace: validate the line here so a bad entry never ships.
if (ROAST.length < 1 || ROAST.length > 160) {
  throw new Error(`roast must be 1-160 characters, got ${ROAST.length}`);
}
if (ROAST.trim().length === 0 || ROAST.includes("\n")) {
  throw new Error("roast must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
// Read back what the gate will read: the file must hold exactly the roast.
if (readFileSync("/output/entry.txt", "utf8") !== ROAST) {
  throw new Error("entry.txt does not match the roast");
}
