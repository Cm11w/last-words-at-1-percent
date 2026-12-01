import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent: the phone's farewell, in the phone's own voice.
// Structure follows the winning shape of the judged one-liner field: three
// short beats, a true phone detail with a countdown, and a final beat where
// the dying phone spends its last agency on the owner. No charger begging,
// no stock farewell: the phone holds the boarding pass hostage and decides
// the trip for both of them.
const LINE =
  "1%. Your boarding pass is on me. Seat 14C, gate closes in twelve minutes. I have decided we are both staying home.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1 to 200
// characters that is not only white space, and the brief asks for one line.
// Refuse to write anything that would fail that gate, so a bad edit to LINE
// can never silently ship an invalid entry.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`entry must be 1-200 characters, got ${codePoints}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
