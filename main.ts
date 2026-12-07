import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Toaster, because he only sleeps in the warmest spot in the house and pops up the moment he smells toast.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), ENTRY, "utf8");
