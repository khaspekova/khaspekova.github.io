// Encrypts the closed part of a case study with its password.
//
//   CASE_PASSWORD='…' node scripts/encrypt-case.mjs enyring
//
// Reads private/<name>.json (not in git) and writes public/locked/<name>.json:
// AES-GCM, key from the password with PBKDF2-SHA256. The site decrypts it in
// the browser (app/components/LockedCase.tsx) with the same settings.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";

const name = process.argv[2];
const password = process.env.CASE_PASSWORD;
if (!name || !password) {
  console.error("usage: CASE_PASSWORD='…' node scripts/encrypt-case.mjs <name>");
  process.exit(1);
}

const ITERATIONS = 250_000;
const plain = readFileSync(`private/${name}.json`, "utf8");
JSON.parse(plain); // fail early on a broken file

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey(
  "raw",
  new TextEncoder().encode(password),
  "PBKDF2",
  false,
  ["deriveKey"],
);
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
  base,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"],
);
const data = await crypto.subtle.encrypt(
  { name: "AES-GCM", iv },
  key,
  new TextEncoder().encode(plain),
);

const b64 = (buf) => Buffer.from(buf).toString("base64");
mkdirSync("public/locked", { recursive: true });
writeFileSync(
  `public/locked/${name}.json`,
  JSON.stringify({
    iterations: ITERATIONS,
    salt: b64(salt),
    iv: b64(iv),
    data: b64(data),
  }) + "\n",
);
console.log(`wrote public/locked/${name}.json`);
