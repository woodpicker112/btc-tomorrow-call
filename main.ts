// Entry for make.fun: "Bitcoin Price Tomorrow: One Number, One Reason"
// Writes one exact BTC price call (Binance BTC/USDT daily close at 00:00 UTC
// on 7 December 2026) plus one sentence of reasoning to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "$44,750 at the 00:00 UTC 7 December close: Bitcoin reclaimed $44,000 on short-covering after dipping to $43,400, and buyers are defending the breakout into the daily close.";

// Gate: the entry must be 1-280 characters and not whitespace-only.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
