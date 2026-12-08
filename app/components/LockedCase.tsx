"use client";

/* eslint-disable @next/next/no-img-element */
import { CSSProperties, useEffect, useRef, useState } from "react";

import base from "@/styles/Boucoup.module.css";
import classes from "@/styles/LockedCase.module.css";

import ScrambleText from "@/components/UI/ScrambleText";
import PasswordGate from "@/components/PasswordGate";
import PhoneVideos from "@/components/PhoneVideos";
import type { TextBlock } from "@/content/boucoup";

// The closed part of a case study. Its texts, pictures and videos live on the
// site only encrypted (public/locked/<name>.json and public/locked/<name>/,
// made by scripts/encrypt-case.mjs). Until the password is entered, the
// first text fades out into white with the password field on it (like the
// paywall on Medium); the right password decrypts the rest in the browser.
// Pictures and videos are decrypted one by one as they come near the screen.
// The password is remembered until the tab is closed.

interface Locked {
  iterations: number;
  salt: string;
  iv: string;
  data: string;
}

/** an encrypted picture or video: public/locked/<name>/<id>.bin */
interface MediaRef {
  id: string;
  type: string;
}

interface Picture {
  media: MediaRef;
  width: number;
  height: number;
  alt: string;
  /** false: no hairline edge (a picture with its own frame, like a laptop) */
  edge?: boolean;
}

type Block =
  | ({ type: "text"; gap: number } & TextBlock)
  | ({ type: "image" | "band" | "wide"; gap: number } & Picture)
  | { type: "row"; gap: number; items: Picture[] }
  | {
      type: "stage";
      gap: number;
      width: number;
      height: number;
      items: (Picture & { left: number; top: number })[];
    }
  | { type: "phones"; gap: number; items: { media: MediaRef; label: string }[] };

const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function unlock(name: string, password: string) {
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
  const blocks = JSON.parse(new TextDecoder().decode(plain)).blocks as Block[];
  return { key, blocks };
}

interface Opened {
  name: string;
  key: CryptoKey;
}

// decrypts one media file once it is within a screen or two of the view,
// and gives back a blob: address for <img>/<video>
function useMedia(opened: Opened, ref: MediaRef) {
  const holder = useRef<HTMLDivElement | null>(null);
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    let objectUrl: string | null = null;
    let cancelled = false;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const res = await fetch(`/locked/${opened.name}/${ref.id}.bin`);
        const bytes = new Uint8Array(await res.arrayBuffer());
        const plain = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: bytes.slice(0, 12) },
          opened.key,
          bytes.slice(12),
        );
        if (cancelled) return;
        objectUrl = URL.createObjectURL(new Blob([plain], { type: ref.type }));
        setUrl(objectUrl);
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [opened, ref]);

  return { holder, url };
}

function Text({ title, lines }: TextBlock) {
  return (
    <div className={base.text}>
      <h2 className={base.heading}>
        <ScrambleText text={title} />
      </h2>
      <div className={base.body}>
        {lines.map((line, i) => (
          <p key={i}>{line || " "}</p>
        ))}
      </div>
    </div>
  );
}

// a picture in a rounded box of its own proportions; fades in once decrypted
function Pic({
  opened,
  picture,
  className = "",
  style,
}: {
  opened: Opened;
  picture: Picture;
  className?: string;
  style?: CSSProperties;
}) {
  const { holder, url } = useMedia(opened, picture.media);
  return (
    <div
      ref={holder}
      className={`${classes.pic} ${picture.edge === false ? classes.noEdge : ""} ${className ?? ""}`}
      style={{ aspectRatio: `${picture.width} / ${picture.height}`, ...style }}
    >
      {url && <img src={url} alt={picture.alt} className={classes.loaded} />}
    </div>
  );
}

function Phones({
  opened,
  items,
}: {
  opened: Opened;
  items: { media: MediaRef; label: string }[];
}) {
  const first = useMedia(opened, items[0].media);
  const second = useMedia(opened, items[1].media);
  return (
    <div ref={first.holder}>
      <div ref={second.holder}>
        <PhoneVideos
          videos={[
            { src: first.url ?? "", label: items[0].label },
            { src: second.url ?? "", label: items[1].label },
          ]}
        />
      </div>
    </div>
  );
}

function BlockView({ block, opened }: { block: Block; opened: Opened }) {
  switch (block.type) {
    case "text":
      return <Text title={block.title} lines={block.lines} />;
    case "image":
      return <Pic opened={opened} picture={block} />;
    // dark full-width band with the picture in the text column
    case "band":
      return (
        <div className={`${base.fullBleed} ${classes.band}`}>
          <div className={classes.bandInner}>
            <Pic opened={opened} picture={block} className={classes.flat} />
          </div>
        </div>
      );
    // full-width picture, as tall as in Figma up to 1280px wide
    case "wide":
      return (
        <div className={base.fullBleed}>
          <Pic opened={opened} picture={block} className={classes.wide} />
        </div>
      );
    // pictures side by side, all the same height
    case "row":
      return (
        <div className={classes.row}>
          {block.items.map((p) => (
            <Pic
              key={p.media.id}
              opened={opened}
              picture={p}
              style={{ flex: `${p.width / p.height} 1 0` }}
            />
          ))}
        </div>
      );
    // pictures placed exactly as on the 1280px Figma frame (they may go past
    // the text column, up to the edge of the frame)
    case "stage":
      return (
        <div
          className={classes.stage}
          style={{ aspectRatio: `${block.width} / ${block.height}` }}
        >
          {block.items.map((p) => (
            <Pic
              key={p.media.id}
              opened={opened}
              picture={p}
              className={classes.stageItem}
              style={{
                left: `${(p.left / block.width) * 100}%`,
                top: `${(p.top / block.height) * 100}%`,
                width: `${(p.width / block.width) * 100}%`,
              }}
            />
          ))}
        </div>
      );
    case "phones":
      return <Phones opened={opened} items={block.items} />;
  }
}

interface Props {
  /** file name in public/locked */
  name: string;
  /** the first text, shown fading out while the case is locked */
  teaser: TextBlock;
}

export default function LockedCase({ name, teaser }: Props) {
  const [opened, setOpened] = useState<(Opened & { blocks: Block[] }) | null>(
    null,
  );
  const storageKey = `case-password:${name}`;

  const tryPassword = async (password: string) => {
    try {
      const { key, blocks } = await unlock(name, password);
      sessionStorage.setItem(storageKey, password);
      setOpened({ name, key, blocks });
      return true;
    } catch {
      return false;
    }
  };

  // already opened in this tab: open again without asking
  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      unlock(name, saved)
        .then(({ key, blocks }) => setOpened({ name, key, blocks }))
        .catch(() => sessionStorage.removeItem(storageKey));
    }
  }, [name, storageKey]);

  if (opened) {
    return (
      <div className={classes.open}>
        <Text {...teaser} />
        {opened.blocks.map((block, i) => (
          <div
            key={i}
            className={classes.block}
            style={{ "--gap": `${block.gap}px` } as CSSProperties}
          >
            <BlockView block={block} opened={opened} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={classes.locked}>
      <div className={classes.teaser} aria-hidden="true">
        <Text {...teaser} />
      </div>
      <PasswordGate onUnlock={tryPassword} />
    </div>
  );
}
