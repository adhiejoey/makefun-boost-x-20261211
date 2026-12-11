// Boost-X entry runner (Node standard library only).
//
// The scored part of this entry lives on X: up to four posts from one
// public account, each quoting or directly replying to a different recent
// @makefunai pool post, with each answered pool post liked beforehand.
// This program only hands the list over: it copies POSTS.json from the
// bot directory to the output directory, byte for byte, and exits 0.
//
// Local rehearsal:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(targetDir, { recursive: true });

try {
  // Fail loudly on a malformed list instead of handing over garbage,
  // but copy the file itself untouched so output stays byte-identical.
  const parsed: unknown = JSON.parse(
    readFileSync(join(sourceDir, 'POSTS.json'), 'utf8'),
  );
  const posts = (parsed as { posts?: unknown }).posts;
  if (
    !Array.isArray(posts) ||
    posts.length === 0 ||
    posts.some((post) => typeof post !== 'string')
  ) {
    throw new Error('POSTS.json must hold a non-empty "posts" list of URLs');
  }
  copyFileSync(join(sourceDir, 'POSTS.json'), join(targetDir, 'POSTS.json'));
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`Could not copy POSTS.json from ${sourceDir}: ${reason}`);
  process.exit(1);
}
