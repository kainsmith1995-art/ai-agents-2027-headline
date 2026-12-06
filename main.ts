import { writeFileSync, mkdirSync } from "node:fs";

const line = "AI agents earn more by 2027: they turn one expert's playbook into a 24/7 sales force, while humans still sell their hours one appointment at a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
