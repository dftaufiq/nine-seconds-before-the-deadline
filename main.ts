// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600). Node 22, standard library only.
//
// The entry itself is an X post carrying a short video about the final seconds
// before a contest closes: a countdown from 10 to 0 over a scoreboard that keeps
// moving as entries land, the board locking at 0, and make.fun's referral end
// card closing the video. This program does exactly one thing: it copies
// POST.json from the repository root to /output/POST.json, where the house
// reads the post's address and then reads the post's counts from X itself.
// Nothing this program writes about the post is scored.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(botDir, "POST.json");

// Read and sanity-check the file first so a malformed POST.json fails loudly
// here instead of silently shipping a broken copy to /output.
const parsed = JSON.parse(readFileSync(postPath, "utf8"));
if (typeof parsed !== "object" || parsed === null || typeof parsed.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url field");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
