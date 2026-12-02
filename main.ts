import * as fs from "node:fs";

// One line in the voice of a houseplant nobody has watered for twelve
// days. The joke is the escalation: the plant is not merely thirsty, it
// has moved past thirst into spite — photosynthesizing pure spite — and is
// already drafting its will on its own fallen leaf, a last will written
// on the evidence of the neglect itself. The specific detail is the
// fallen leaf as stationery: the plant's own dying part becomes the paper
// for its final accusation.
const text =
  "Twelve days without water, and now I am photosynthesizing pure spite while drafting my will on my own fallen leaf.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 114 characters; it contains no multi-byte characters,
// so the file is 114 bytes. The gate counts characters, not bytes.
if (text.length !== 114) {
  throw new Error(`Expected the 114-character line, got ${text.length}`);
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
