// A 3 A.M. dispatch, delivered with the urgency it deserves.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "wake up. the laundry basket just cracked under me and i need you to tell everyone it was the dog we don't have";

if (text.length < 1 || text.length > 120 || text.includes("\n")) {
  throw new Error(`entry must be one line of 1-120 characters, got ${text.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
