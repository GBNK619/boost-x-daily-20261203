// Boost make.fun's newest posts on X (boost-x-daily-20261203-0800).
//
// This program copies POSTS.json from the repository root to the output
// directory and exits 0. That is all it has to do. The entry is the posts
// themselves: up to 4 posts of your own on X, all from one public account,
// each quoting or replying directly to a different one of make.fun's newest
// posts on x.com/makefunai, with make.fun or @makefunai and your play code
// in each one's own words. The house reads POSTS.json from the repository
// and the posts' reposts, quotes and likes from X. Nothing this program
// writes is scored.
//
// POSTS.json here holds a placeholder address until Gideon posts from
// @FateValentineID and hands back the real post addresses. Replace the
// placeholder with those addresses before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

// Validate POSTS.json before copying: it must name 1 to 4 posts as
// {"posts": ["https://x.com/<handle>/status/<id>", ...]}. A bad list is
// refused by the house before grading, so fail loudly here instead.
let posts: unknown;
try {
  posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const list = (posts as { posts?: unknown }).posts;
if (
  !Array.isArray(list) ||
  list.length < 1 ||
  list.length > 4 ||
  list.some((u) => typeof u !== 'string' || u.length === 0)
) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 non-empty post URLs.');
  process.exit(1);
}

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
