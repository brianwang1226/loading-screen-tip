// A loading screen tip that gives up on being helpful.
// The screen tells you to fold the fitted sheet, then admits the sheet
// owns a 96-win streak against you and has stopped trying.
// Kept short on purpose: the joke lands in one breath.
import fs from "node:fs";
import path from "node:path";

const tip = "Tip: fold the fitted sheet now — it has beaten you 96 times and it is not even trying anymore.";
const LIMIT_CHARS = 160;
const LIMIT_WORDS = 25;

if (tip.length < 1 || tip.length > LIMIT_CHARS) {
  throw new Error("tip is outside the character gate");
}
const words = tip.split(/\s+/).filter((w) => w.length > 0);
if (words.length > LIMIT_WORDS) {
  throw new Error("tip is over the word cap");
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(target, { recursive: true });
fs.writeFileSync(path.join(target, "entry.txt"), tip, "utf8");
