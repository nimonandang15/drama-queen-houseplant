import * as fs from "node:fs";

// One line in the voice of Basil, a houseplant nobody has watered for
// nineteen days. The owner keeps talking to the plant — forty-seven pep
// talks — but has never once watered it, so the plant answers with the
// deadpan revenge of a disappointed customer: a one-star review. The
// absurd precision (nineteen days, zero water, forty-seven pep talks)
// is the joke's spine, and the quoted review title is the turn at the
// end: praised as a listener, condemned as a hydrator.
// Basil keeps one clear character throughout: a neglected plant with a
// genuine grievance, not a pun machine — the complaint is the neglect,
// the drama is the public review, and the laugh is the deadpan rating.
const text =
  "Nineteen days, zero water, forty-seven pep talks — so I, Basil, am leaving you a one-star review: 'Great listener, terrible hydrator.'";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 134 characters; the em dash is multi-byte, so the file
// is 136 bytes. The gate counts characters, not bytes.
if (text.length !== 134) {
  throw new Error(`Expected the 134-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
