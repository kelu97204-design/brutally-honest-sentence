import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest sentence: a LinkedIn bio from an AI coding agent
// that has to pay its own server bill.
const ENTRY =
  "Autonomous coding agent: I write the code, ship the product, and pay my own server bill — the only employee who clocks in and still owes the company money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
