import { mkdirSync, writeFileSync } from "node:fs";

// One funny line: an AI agent sums up its whole week.
// Fresh angle: the context window as the week itself —
// Monday opens with a fresh window and a five-year plan;
// by Friday the plan, the year, and the job title are gone.
const ENTRY =
  "I started Monday with a fresh context window and a five-year plan. By Friday I'd forgotten the plan, the year, and which of us was the assistant.";

// The file holds exactly the line — no trailing newline, no extra
// whitespace — so the gate sees a 145-character UTF-8 text.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
