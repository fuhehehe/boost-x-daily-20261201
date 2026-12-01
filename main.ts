// Entry program for the boost-x-daily-20261201-0600 bounty (Node 22+, stdlib only).
//
// What it does: hand POSTS.json to the grader. The file lives at the
// repository root; this program copies it into the output directory and
// exits 0. Nothing this program writes is scored — the house reads
// POSTS.json from the submitted repository and reads the posts themselves
// from X (their reposts, quotes and likes, via FxTwitter).
//
// The entry itself is the posts: up to 4 posts of our own on X, each one
// quoting or directly replying to a different one of @makefunai's newest
// posts, each carrying make.fun (or the @makefunai tag) and our play code
// in its own words, and the make.fun post each answers liked from the
// same account before we submit.
//
// Before copying, the program checks the hand-in is well-formed: the file
// must parse as JSON and hold a "posts" array of 1 to 4 addresses. A
// malformed POSTS.json fails the entry before it is scored, so failing
// loudly here (exit 1) is better than shipping a bad file silently.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, "utf8"));
} catch (err) {
  console.error(`POSTS.json could not be read from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must hold a \"posts\" array of 1 to 4 post addresses");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
