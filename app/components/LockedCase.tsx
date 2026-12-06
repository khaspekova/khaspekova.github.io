"use client";

import { useEffect, useState } from "react";

import base from "@/styles/Boucoup.module.css";
import classes from "@/styles/LockedCase.module.css";

import ScrambleText from "@/components/UI/ScrambleText";
import PasswordGate from "@/components/PasswordGate";
import type { TextBlock } from "@/content/boucoup";

// The closed part of a case study. Its text lives on the site only encrypted
// (public/locked/<name>.json, made by scripts/encrypt-case.mjs). Until the
// password is entered, the first text fades out into white with the password
// field on it (like the paywall on Medium); the right password decrypts the
// rest in the browser. The password is remembered until the tab is closed.

interface Locked {
  iterations: number;
  salt: string;
  iv: string;
  data: string;
}

const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function decrypt(name: string, password: string) {
  const res = await fetch(`/locked/${name}.json`);
  const locked: Locked = await res.json();
  const baseKey = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: fromB64(locked.salt),
      iterations: locked.iterations,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  // a wrong password makes this throw
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: fromB64(locked.iv) },
    key,
    fromB64(locked.data),
  );
  return JSON.parse(new TextDecoder().decode(plain)).sections as TextBlock[];
}

function Text({ title, lines }: TextBlock) {
  return (
    <div className={base.text}>
      <h2 className={base.heading}>
        <ScrambleText text={title} />
      </h2>
      <div className={base.body}>
        {lines.map((line, i) => (
          <p key={i}>{line || " "}</p>
        ))}
      </div>
    </div>
  );
}

interface Props {
  /** file name in public/locked */
  name: string;
  /** the first text, shown fading out while the case is locked */
  teaser: TextBlock;
}

export default function LockedCase({ name, teaser }: Props) {
  const [sections, setSections] = useState<TextBlock[] | null>(null);
  const storageKey = `case-password:${name}`;

  const unlock = async (password: string) => {
    try {
      const result = await decrypt(name, password);
      sessionStorage.setItem(storageKey, password);
      setSections(result);
      return true;
    } catch {
      return false;
    }
  };

  // already opened in this tab: open again without asking
  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      decrypt(name, saved)
        .then(setSections)
        .catch(() => sessionStorage.removeItem(storageKey));
    }
  }, [name, storageKey]);

  if (sections) {
    return (
      <div className={classes.open}>
        <Text {...teaser} />
        {sections.map((s) => (
          <Text key={s.title} {...s} />
        ))}
      </div>
    );
  }

  return (
    <div className={classes.locked}>
      <div className={classes.teaser} aria-hidden="true">
        <Text {...teaser} />
      </div>
      <PasswordGate onUnlock={unlock} />
    </div>
  );
}
