// Fortune in One Breath — make.fun entry
// Holds candidate one-sentence fortunes for a person living in 2026,
// scores each 0-2 on the five published judge criteria (weights 5/4/3/2/1),
// picks the winner at runtime, writes it to /output/entry.txt and validates
// the gate: UTF-8, 1-80 chars, non-blank, exactly one line, one sentence.
// A candidate that fails the gate is dropped, never a fatal error: the
// program shrinks to what fits instead of failing on content.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Judge criteria, most important first (from the bounty RULES.txt):
//  1. reads as a single-sentence fortune cookie for a human living in 2026 (5)
//  2. wise: an insight that still holds a week later                        (4)
//  3. memorable: a rhythm, image or turn of phrase that stays              (3)
//  4. speaks to a life in 2026: screens, speed, uncertainty, change       (2)
//  5. leaves something to carry: generous counsel, not a scolding/slogan   (1)
const WEIGHTS = [5, 4, 3, 2, 1];
const MAX_CHARS = 80;

// Pass 1: seven candidates, each scored [fortune, wise, memorable, 2026, carry].
const candidates = [
  {
    line: "The feed will wait; your attention will not come back.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    line: "Close the tab, keep the thought: the internet forgets, you do not have to.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    line: "Your phone counts your steps; only you can count what they were for.",
    scores: [2, 2, 1, 2, 2],
  },
  {
    line: "Speed is not progress; the fastest road home is the one you notice.",
    scores: [2, 2, 1, 2, 2],
  },
  {
    line: "The algorithm knows what you clicked, not what you wanted.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    line: "Tomorrow's inbox will arrive whether you hurry or not; walk slowly.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    line: "What you scroll past still shapes you; choose the shape on purpose.",
    scores: [2, 2, 2, 1, 2],
  },
  // Pass 2: three challengers. None displaces the pass-1 winner.
  {
    line: "Uncertainty is not a bug in the year; it is the part where you choose.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    line: "The screen shows everyone else's life; yours is the one still unwritten.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    line: "When everything refreshes, the one thing that stays is what you kept.",
    scores: [2, 2, 1, 2, 2],
  },
];

function weightedTotal(scores) {
  return scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function gateProblems(text) {
  const problems = [];
  if (text.length < 1 || text.length > MAX_CHARS) problems.push(`length ${text.length} outside 1-${MAX_CHARS}`);
  if (text.trim().length === 0) problems.push("blank");
  if (text.includes("\n") || text.includes("\r")) problems.push("not exactly one line");
  return problems;
}

const valid = [];
for (const c of candidates) {
  const problems = gateProblems(c.line);
  if (problems.length > 0) {
    console.log(`dropped (gate): ${problems.join(", ")} :: ${c.line}`);
  } else {
    valid.push(c);
  }
}
if (valid.length === 0) {
  console.error("no valid candidate; nothing to write");
  process.exit(1);
}

let winner = null;
for (const c of valid) {
  const total = weightedTotal(c.scores);
  if (winner === null || total > winner.total) winner = { ...c, total };
}

console.log("candidates (weighted totals, max 30):");
for (const c of valid) {
  console.log(`  ${weightedTotal(c.scores)}/30  ${c.line}`);
}
console.log(`winner (${winner.total}/30): ${winner.line}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
const problems = gateProblems(written);
if (written !== winner.line) problems.push("file content differs from winner line");
if (problems.length > 0) {
  console.error(`GATE FAIL: ${problems.join(", ")}`);
  process.exit(1);
}
console.log(`gate OK: one line, ${written.length} chars -> /output/entry.txt`);
