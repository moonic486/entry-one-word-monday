/*
 * One Word Monday — submission helper.
 *
 * Entry format: `entry.txt` (repo root) must hold exactly one
 * whitespace-separated token — a single word or a single emoji, nothing else.
 * Surrounding whitespace/newlines are tolerated; a second token is a hard error.
 *
 * Usage:
 *   node --experimental-strip-types main.ts
 *   MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
 *
 * The output directory defaults to /output, is created recursively if missing,
 * and receives a verbatim copy of the entry as `entry.txt`.
 */

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Hand in this repo's one-token answer.
 *
 * The answer lives next to this script as `entry.txt`; it is validated first and
 * only then copied verbatim into the output directory (never rewritten), so the
 * submitted file is byte-identical to the source.
 */

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const ENTRY_NAME = 'entry.txt';
const DEFAULT_OUTPUT_DIR = '/output';

/** Where the submission must land: `$MAKEFUN_OUTPUT_DIR`, else `/output`. */
function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
}

/**
 * Reject anything that is not exactly one whitespace-separated token, since the
 * bounty accepts a single word or a single emoji and nothing more.
 */
function assertSingleToken(text: string): void {
  const tokenCount = text.trim().split(/\s+/).filter((part) => part.length > 0).length;
  if (tokenCount !== 1) {
    throw new Error(
      `entry.txt must contain exactly one whitespace-separated token, found ${tokenCount}`,
    );
  }
}

function copyEntry(outputDir: string): void {
  const sourcePath = join(REPO_ROOT, ENTRY_NAME);

  assertSingleToken(readFileSync(sourcePath, 'utf8'));

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, join(outputDir, ENTRY_NAME));
}

copyEntry(resolveOutputDir());
