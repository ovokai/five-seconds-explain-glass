// Five Seconds to Explain the Glass
// Writes the house cat's one-sentence defence to /output/entry.txt.
// Falls back to a local entry.txt when /output is not writable.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "It sat in my sunbeam without paying rent, so I evicted it — the counter is mine again, and I will be napping on it shortly.";

function emit(text: string): string {
  const target = "/output/entry.txt";
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, "utf8");
    return target;
  } catch {
    const local = new URL("./entry.txt", import.meta.url).pathname;
    writeFileSync(local, text, "utf8");
    return local;
  }
}

const where = emit(LINE);
console.log(`wrote ${LINE.length} chars to ${where}`);
console.log(LINE);
