"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

import classes from "@/styles/PasswordGate.module.css";

// The password field under a locked case study: a white pill with a lock,
// the input and an arrow button. A wrong password shakes it.

interface Props {
  /** checks the password; resolves to false when it is wrong */
  onUnlock: (password: string) => Promise<boolean>;
}

export default function PasswordGate({ onUnlock }: Props) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!value || checking) return;
    setError(false);
    setChecking(true);
    const ok = await onUnlock(value);
    setChecking(false);
    // restart the shake animation on every wrong try
    if (!ok) requestAnimationFrame(() => setError(true));
  };

  return (
    <div className={classes.gate}>
      <form
        className={`${classes.pill} ${error ? classes.error : ""}`}
        onSubmit={submit}
        noValidate
      >
        <svg
          className={classes.lock}
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        <input
          className={classes.input}
          type="password"
          placeholder="Enter password"
          aria-label="Case study password"
          autoComplete="current-password"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError(false);
          }}
        />
        <button
          type="submit"
          className={classes.submit}
          aria-label="Open the case study"
          disabled={!value || checking}
        >
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
      <p className={classes.hint} aria-live="polite">
        {error ? (
          "Try again"
        ) : (
          <>
            No password? <Link href="/contact">Ask me</Link>
          </>
        )}
      </p>
    </div>
  );
}
