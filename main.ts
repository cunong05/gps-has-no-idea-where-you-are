// The GPS Has No Idea Where You Are — make.fun entry.
// Writes exactly one joke: a single line of dialogue in the voice of a GPS
// unit speaking to a driver who is completely lost.
//
// The line is a calm, cheerful reroute announcement from the device itself:
// confident about the route, unbothered that the route is absurd. No
// "recalculating" gag — that one is worn out; the laugh comes from the
// machine's cheerful confidence while being completely lost.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I have found a shorter route. It goes through a field, a river, and what appears to be a wedding.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the sealed scorer requires UTF-8 text of 1 to 200 characters.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${JOKE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
