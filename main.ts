// Funniest Loading Screen Tip for Real Life Wins entry.
// One sentence, second person, fake-helpful loading screen voice: fold the
// fitted sheet now — then the turn: the sheet has a win record against you
// (96 times) and is not even trying anymore. Two beats: fake-helpful tip,
// then the sheet's win record. Gate 1-160 chars, 94 chars
// (58.8%), 20 words (max 25). Entry text is the sealed draft; this revision
// only clarifies the comment. Writes one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Tip: fold the fitted sheet now — it has beaten you 96 times and it is not even trying anymore.";

// Gate guard: the sealed scorer only accepts 1-160 chars, one sentence, max 25 words.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-160 gate`);
}
if (entry.split(/\s+/).length > 25) {
  throw new Error(`entry is ${entry.split(/\s+/).length} words, over the 25-word cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
