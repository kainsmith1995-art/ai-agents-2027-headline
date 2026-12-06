import { writeFileSync, mkdirSync } from "node:fs";

const line = "AI agents earn more by 2027: one tireless copy of a proven workflow can sell the same digital labor 24/7, while humans still queue for the next hour.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
