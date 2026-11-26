import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "A fridge that counts your midnight snacks and, after the third, locks itself for 20 minutes, files a noise complaint against your stomach, and only reopens after you apologise out loud to the leftovers.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_LENGTH = 220;

function assertWithinLimit(pitch: string): void {
  if (pitch.length > MAX_LENGTH) {
    throw new Error(
      `Pitch is ${pitch.length} characters, exceeding the ${MAX_LENGTH}-character limit.`,
    );
  }
  if (pitch.trim().length === 0) {
    throw new Error("Pitch must not be blank.");
  }
}

function main(): void {
  assertWithinLimit(PITCH);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, PITCH, "utf8");
}

main();
