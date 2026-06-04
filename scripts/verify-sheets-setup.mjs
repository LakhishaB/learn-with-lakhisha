/**
 * Run: node scripts/verify-sheets-setup.mjs
 * Checks .env.local and optionally pings the Google Sheet webhook.
 */
import { readFileSync } from "fs";
import { resolve } from "path";

const envPath = resolve(process.cwd(), ".env.local");
let env = {};
try {
  const text = readFileSync(envPath, "utf8");
  for (const line of text.split(/\n/)) {
    if (!line || line.startsWith("#")) continue;
    const i = line.indexOf("=");
    if (i === -1) continue;
    env[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
} catch {
  console.error("❌ .env.local not found");
  process.exit(1);
}

const url = env.GOOGLE_SHEET_WEBHOOK_URL;
const secret = env.GOOGLE_SHEET_SECRET ?? "";

if (!url) {
  console.error("❌ GOOGLE_SHEET_WEBHOOK_URL is empty in .env.local");
  process.exit(1);
}
if (!url.includes("script.google.com") || !url.endsWith("/exec")) {
  console.error("❌ URL should be a Google Apps Script web app URL ending in /exec");
  process.exit(1);
}

console.log("✓ GOOGLE_SHEET_WEBHOOK_URL is set (" + url.length + " chars)");
console.log(secret ? "✓ GOOGLE_SHEET_SECRET is set" : "○ GOOGLE_SHEET_SECRET is empty (OK if Apps Script SHEET_SECRET is also empty)");

const payload = {
  secret,
  timestamp: new Date().toISOString(),
  type: "Setup verification",
  name: "Test User",
  email: "test@example.com",
  phone: "",
  studentGrade: "Test",
  subjects: "Verification",
  message: "If you see this row in your sheet, the webhook works.",
};

console.log("\nSending test row to Google Sheet…");
const res = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
  redirect: "follow",
});

const text = await res.text();
let json = {};
try {
  json = JSON.parse(text);
} catch {
  /* ignore */
}

if (json.success) {
  console.log("✓ Google Sheet accepted the submission — check your spreadsheet for a new row.");
  process.exit(0);
}

if (json.error === "Unauthorized") {
  console.error("❌ Secret mismatch: set the same value in Apps Script SHEET_SECRET and .env.local GOOGLE_SHEET_SECRET");
  process.exit(1);
}

console.error("❌ Webhook failed:", res.status, text.slice(0, 200));
process.exit(1);
