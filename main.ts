import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ Checked in at 2:07, boiled by 2:10, abandoned for a phone scroll until soggy — one star; even I have a three-minute plan, which is three more than he has for 9am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
