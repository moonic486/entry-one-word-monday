import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The bounty allows exactly one word or one emoji — nothing else. */
function assertSingleToken(text: string): void {
  const tokens = text.trim().split(/\s+/).filter((token) => token.length > 0);
  if (tokens.length !== 1) {
    throw new Error(
      `entry.txt must contain exactly one whitespace-separated token, found ${tokens.length}`,
    );
  }
}

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Path to the single-token answer file that ships with this repo.
const entryPath = join(here, 'entry.txt');

/** Copy the validated answer into `outDir`, creating it if needed. */
function handIn(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(entryPath, join(outDir, 'entry.txt'));
}

assertSingleToken(readFileSync(entryPath, 'utf8'));

handIn(outputDir);
