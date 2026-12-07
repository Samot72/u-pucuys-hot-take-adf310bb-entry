import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, no hedging: the sharpest true take on AI coding agents.
const line =
  "AI coding agents did not make junior developers obsolete; they made senior developers admit most of their job was typing boilerplate they never enjoyed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
