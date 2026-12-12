import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ Third packet since Monday: torn open with his teeth at 2:07, served in the unwashed mug beside his 9am assignment — one star; the other four are asleep, like he should be.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
