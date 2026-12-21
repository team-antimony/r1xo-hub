// Lightweight check validating /api/motd.json config shape, byte budget, and end-user hygiene.
// Usage: node scripts/check-motd.mjs (run from site/).
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const src = readFileSync(resolve("src/data/motd.ts"), "utf8");
const banned = [
  /\beconomy\b/i,
  /\bunlock_all\b/i,
  /999,999/,
  /\bxuid\b/i,
  /tls proxy/i,
  /sync-dev\.sh/i,
  /\bsetExpFog\b/i,
  /1649370/,
];
for (const re of banned) {
  if (re.test(src)) {
    console.error(`FAIL: banned internal/economy term matched in motd.ts: ${re}`);
    process.exit(1);
  }
}

const bytes = Buffer.byteLength(src, "utf8");
if (bytes > 48 * 1024) {
  console.error(`FAIL: motd.ts is ${bytes} bytes (keep well under client 65536-byte feed cap)`);
  process.exit(1);
}

for (const svc of ["Authentication", "Master Server", "Relay Services", "Updates & Notices"]) {
  if (!src.includes(`name: "${svc}"`)) {
    console.error(`FAIL: missing core service "${svc}" in motd.ts`);
    process.exit(1);
  }
}

console.log(`OK: motd.ts (${bytes} bytes, 4 core services, clean end-user copy)`);
