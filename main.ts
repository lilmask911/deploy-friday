// Deploying on a Friday: real pain, shipped before the weekend.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FRIDAY_PAIN =
  "We deploy on Fridays so the bugs get two full days to settle in and feel at home.";

function checkDeploy(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`deploy line must be 1-160 chars, got ${text.length}`);
  }
}

checkDeploy(FRIDAY_PAIN);

const prodDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(prodDir, { recursive: true });
writeFileSync(join(prodDir, "entry.txt"), FRIDAY_PAIN + "\n", "utf8");
// Print the pain before prod prints it for us on Saturday.
console.log(`friday deploy confessed (${FRIDAY_PAIN.length} chars)`);
console.log(FRIDAY_PAIN);
