// Everyday Things, Two Lines, Longer Run
// make.fun bounty u-suga-everyday-things-two-lines-longer-run-f8734479
//
// Writes the two-line explanation to /output/entry.txt:
//   Line 1 — one vivid sentence explaining one everyday thing (a shadow)
//   to a 10-year-old, built on a single concrete, surprising analogy.
//   Line 2 — one sentence saying why that analogy works: what it maps
//   and what it leaves out.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your shadow is a flat, dark twin that copies your every move but can never speak, eat, or step away from the ground.\n" +
  "The twin idea maps how the shadow keeps your shape and moves when you move, but it leaves out that a shadow has no body of its own — it is only the patch of ground where your body blocks the light.\n";

const outDir = "/output";

// The grader mounts /output root-owned: never remove the directory itself,
// only its contents.
for (const name of ["entry.txt"]) {
  try {
    rmSync(`${outDir}/${name}`, { force: true });
  } catch {
    // A stale entry that cannot be removed is overwritten below anyway.
  }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
