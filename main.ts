import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Friday's one-line deploy spawned a 2 a.m., 400-message incident thread where autocomplete only knew my name.";

const outputPath =
  (process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
