// BTC Tomorrow: Sharpest Price Call Wins — make.fun program/v1 entry.
//
// The program writes one committed two-sentence BTC call for tomorrow,
// 9 Dec 2026, to the absolute path /output/entry.txt. It reads nothing from
// the network, the environment, or the disk beyond its own source: the call
// below was fixed at build time from market research on 8 Dec 2026.
//
// Build-time picture (8 Dec 2026, ~01:30 UTC): BTC near $47,100, up roughly
// 2% on the day, still digesting a violent round trip — a crash to about
// $40,800 over the weekend, then a sharp relief bounce. Spot ETF flows were
// heavily negative into the drop, and options traders were still paying up
// for downside protection. The one scheduled event that can move BTC inside
// the next 24 hours is the Federal Reserve's rate decision at 2 p.m. ET on
// 9 Dec: a 25bp hike is priced at roughly 97%, so the market-moving piece
// is the 2027 dot plot. A hawkish dot plot reprices the path of rates higher
// and hits the leveraged longs that piled into the bounce first.

import { mkdirSync, writeFileSync } from "node:fs";

// One coherent thesis, three parts: a committed direction and target, the
// single 24-hour catalyst with its mechanism, and an exact invalidation.
const DIRECTION =
  "Tomorrow BTC slides toward $44,500 when the Fed delivers its expected " +
  "25bp hike at 2 p.m. ET alongside a hawkish 2027 dot plot, unwinding the " +
  "leveraged longs that chased the rebound from the $40,800 weekend low.";
const INVALIDATION =
  "The call dies if BTC closes above $48,750, today's high.";

const ENTRY = `${DIRECTION} ${INVALIDATION}`;

// The gate allows 1–400 characters; stay well inside it by construction.
if (ENTRY.length < 1 || ENTRY.length > 400) {
  throw new Error(`entry length ${ENTRY.length} outside 1-400 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
