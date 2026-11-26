// Funniest Forecast for a City That Isn't
// Writes one line (<=120 chars) to /output/entry.txt on every run.
// Deterministic: same bytes every run. Stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "New Breadcrumbs: sunny spells, 70% chance of rain, 100% chance nobody can find us on any map. High 72.";

// Gate guard (revision 2): fail loudly instead of writing an invalid entry.
// The sealed scorer requires UTF-8 text of 1 to 120 characters, not only
// whitespace. Count characters (code points), not bytes.
const length = [...ENTRY].length;
if (length < 1 || length > 120) {
  throw new Error(
    `entry length ${length} is outside the 1-120 character gate; refusing to write`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace; refusing to write");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line; refusing to write");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
