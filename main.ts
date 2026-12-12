import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ A regular since Monday: third packet, torn with his teeth at 2:07, eaten from the unwashed mug over his 9am assignment. One star — the other four went to bed, like he should have.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
