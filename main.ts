// One Line to Your Boss You'd Never Send.
// At most 200 characters: the exact boss moment, said out loud
// with no consequences. Specific beats generic every time.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  moment: string;
  sting: string;
}

const candidates: Candidate[] = [
  {
    line: "Per my last email — the one you called 'a great idea' in the all-hands before presenting it as yours — I'd like my promotion back from your nephew.",
    moment: "all-hands",
    sting: "your nephew",
  },
  {
    line: "Your 2 a.m. 'quick question' has been answered: no, and the file is called final_v7_REAL because you renamed my final six times.",
    moment: "2 a.m.",
    sting: "final_v7_REAL",
  },
  {
    line: "Thanks for the feedback sandwich: 'great energy, everything's wrong, great energy' is not management, it's a screensaver with a salary.",
    moment: "feedback sandwich",
    sting: "screensaver with a salary",
  },
];

// Score against the brief: gate first, then a named moment and a
// closing sting inside the line itself, then brevity. Corporate-safe
// filler ("per my last email" used sincerely) earns nothing; here it
// is the weapon, which is the joke.
function score(c: Candidate): number {
  if (c.line.length < 1 || c.line.length > 200) return -1;
  if (c.line.includes("\n")) return -1;
  let s = 0;
  if (c.line.includes(c.moment)) s += 4;
  if (c.line.includes(c.sting)) s += 4;
  if (/\byou\b/i.test(c.line)) s += 2;
  s += Math.max(0, (210 - c.line.length) / 100);
  return s;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const chosen = ranked[0];
if (score(chosen) < 10) throw new Error("no candidate meets the brief");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen.line + "\n", "utf8");
console.log(chosen.line);
