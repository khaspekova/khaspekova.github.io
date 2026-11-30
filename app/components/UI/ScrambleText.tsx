"use client";

import { Fragment, useEffect, useRef, useState } from "react";

import classes from "@/styles/ScrambleText.module.css";

// Text "decoding" effect (like the header on marcellozanetta.com):
// first every letter flickers as random symbols, then the real letters
// appear one by one from left to right. It runs once, when the text first
// scrolls into view. Screen readers always get the real text.
//
// Each word keeps the width of the real word, so the text around does not
// jump and long titles can still wrap onto several lines.

const SYMBOLS = "abcdefghijklmnopqrstuvwxyz!@#$%&*+=-_~^?<>/|[]{}()";
const TICK_MS = 50; // how often the symbols change

const randomSymbol = () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

interface ScrambleTextProps {
  text: string;
  // how long only symbols are shown before the letters start to appear
  scrambleMs?: number;
  // then one more real letter every letterMs
  letterMs?: number;
}

export default function ScrambleText({
  text,
  scrambleMs = 700,
  letterMs = 55,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // the scrambled text while the animation runs, otherwise null
  const [shown, setShown] = useState<string | null>(null);
  // until the animation starts the real text is invisible (but keeps its
  // place), so it does not flash before the symbols appear
  const [pending, setPending] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPending(false);
      return;
    }

    let timer: ReturnType<typeof setInterval> | undefined;

    const start = () => {
      setPending(false);
      setShown(text.replace(/[^ ]/g, randomSymbol));
      const t0 = performance.now();
      timer = setInterval(() => {
        const elapsed = performance.now() - t0;
        const revealed = Math.max(
          0,
          Math.floor((elapsed - scrambleMs) / letterMs),
        );
        if (revealed >= text.length) {
          clearInterval(timer);
          setShown(null);
          return;
        }
        setShown(
          text
            .split("")
            .map((ch, i) => (i < revealed || ch === " " ? ch : randomSymbol()))
            .join(""),
        );
      }, TICK_MS);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          start();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [text, scrambleMs, letterMs]);

  if (shown === null) {
    return (
      <span ref={ref} data-scramble={pending ? "pending" : undefined}>
        {text}
      </span>
    );
  }

  // split into words; `shown` has the same length and spaces as `text`
  const words = text.split(" ");
  let pos = 0;

  return (
    <span ref={ref}>
      {words.map((word, i) => {
        const scrambled = shown.slice(pos, pos + word.length);
        pos += word.length + 1;
        return (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className={classes.word}>
              <span className={classes.hidden}>{word}</span>
              <span className={classes.scramble} aria-hidden="true">
                {scrambled}
              </span>
            </span>
          </Fragment>
        );
      })}
    </span>
  );
}
