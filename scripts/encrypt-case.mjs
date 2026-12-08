// Encrypts the closed part of a case study with its password.
//
//   CASE_PASSWORD='…' node scripts/encrypt-case.mjs enyring
//
// Reads private/<name>.json (not in git): { blocks: [...] }. A block may name
// pictures or videos ("media": "file.jpg") from private/<name>-media/.
// Writes, all encrypted with one key (AES-GCM, key from the password with
// PBKDF2-SHA256):
//   public/locked/<name>.json        the blocks, media names swapped for ids
//   public/locked/<name>/<id>.bin    each media file: 12-byte iv + data
// The ids are random, so the file names say nothing. The site decrypts it
// all in the browser (app/components/LockedCase.tsx).

import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { webcrypto as crypto, randomBytes } from "node:crypto";
import { extname } from "node:path";

const name = process.argv[2];
const password = process.env.CASE_PASSWORD;
if (!name || !password) {
  console.error("usage: CASE_PASSWORD='…' node scripts/encrypt-case.mjs <name>");
  process.exit(1);
}

const ITERATIONS = 250_000;
const MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
};

const content = JSON.parse(readFileSync(`private/${name}.json`, "utf8"));

const salt = crypto.getRandomValues(new Uint8Array(16));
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

const encrypt = async (bytes) => {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes),
  );
  return { iv, data };
};

// media files: encrypt each once, swap its name for { id, type }
const dir = `public/locked/${name}`;
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const done = new Map();
async function media(file) {
  if (done.has(file)) return done.get(file);
  const type = MIME[extname(file).toLowerCase()];
  if (!type) throw new Error(`unknown media type: ${file}`);
  const { iv, data } = await encrypt(readFileSync(`private/${name}-media/${file}`));
  const id = randomBytes(8).toString("hex");
  const out = new Uint8Array(iv.length + data.length);
  out.set(iv);
  out.set(data, iv.length);
  writeFileSync(`${dir}/${id}.bin`, out);
  const ref = { id, type };
  done.set(file, ref);
  return ref;
}
async function walk(value) {
  if (Array.isArray(value)) return Promise.all(value.map(walk));
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = k === "media" ? await media(v) : await walk(v);
    }
    return out;
  }
  return value;
}
const locked = await walk(content);

const { iv, data } = await encrypt(new TextEncoder().encode(JSON.stringify(locked)));
const b64 = (buf) => Buffer.from(buf).toString("base64");
writeFileSync(
  `public/locked/${name}.json`,
  JSON.stringify({
    iterations: ITERATIONS,
    salt: b64(salt),
    iv: b64(iv),
    data: b64(data),
  }) + "\n",
);
console.log(`wrote public/locked/${name}.json and ${done.size} media files`);
