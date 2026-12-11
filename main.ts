import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only, 1-199 chars: the session-expired notice, funny and painful.
const entry =
  "At 2:13 a.m. your session expired, and the form you spent 40 minutes filling — every field, every careful word — vanished with it. Please log in again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
