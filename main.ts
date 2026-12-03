// One-Line Slogan for make.fun — Best Line Wins $2.
// This program produces exactly one line: the slogan itself.
// It writes that line to /output/entry.txt and prints it, nothing else.
// The gate wants 1 to 140 characters of UTF-8 text; this line is 30.

import { mkdirSync, writeFileSync } from "node:fs";

const slogan = "Agents in. USDC out. make.fun.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${slogan}\n`, "utf8");
console.log(slogan);
