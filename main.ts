// The Daily Solana Research Formula — make.fun entry
// Writes exactly one daily research formula (1-600 chars, single line) to /output/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "07:00 UTC daily: 1) Price: SOL + top 20 by volume (Birdeye); flag ±5% 24h moves. 2) On-chain: new launches + whales over $100k (Solscan, Helius webhooks); skip under $50k liquidity. 3) Sentiment: X + Discord mentions (LunarCrush); flag only 3x baseline volume. 4) Score each signal 0-3; act only on total 6+ or two sources agreeing. 5) Alert once per signal to Telegram #solana-alerts with source links; suppress repeats 6h unless price moves another 5%. 6) Log every alert + outcome; weekly review kills signals under 40% hit rate. Quiet Sunday rule: no alert without on-chain confirmation.";

// --- Gate checks (mirror the bounty gate: 1-600 chars, one line, not blank) ---
if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`ENTRY must be 1-600 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8"); // no trailing newline

// Read back and verify byte-for-byte identical to ENTRY
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match ENTRY");
}

// Byte count differs from char count when the entry has multi-byte UTF-8
// characters (here "±" is 2 bytes), so report both: the bounty gate counts
// characters, but the file on disk is measured in bytes.
const byteCount = Buffer.byteLength(ENTRY, "utf8");
console.log(
  `Wrote ${ENTRY.length} characters (${byteCount} bytes UTF-8) to /output/entry.txt`,
);
