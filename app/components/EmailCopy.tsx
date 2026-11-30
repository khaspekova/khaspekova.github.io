"use client";

import { useEffect, useRef } from "react";

import classes from "@/styles/Contact.module.css";

import { useCursorContext } from "@/hooks/useCursorContext";
import ScrambleText from "@/components/UI/ScrambleText";

// Big email lettering on the contact page: the cursor says "copy",
// a click copies the address and the cursor says "copied" for a moment.
// The lettering is live text (it used to be email_khaspekova.svg), so it can
// "decode" like the headings: "k.khaspekova" / "@gmail.com" with an orange @.
export default function EmailCopy({ email }: { email: string }) {
  const { setCursorText } = useCursorContext();
  const [local, domain] = email.split("@");
  const isHovering = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // clear the cursor text if the page is left while hovering
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
      setCursorText("");
    };
  }, [setCursorText]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // older browsers: copy through a hidden text field
      const field = document.createElement("textarea");
      field.value = email;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }

    setCursorText("copied");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCursorText(isHovering.current ? "copy" : "");
    }, 1500);
  };

  return (
    <button
      type="button"
      className={classes.email}
      aria-label={`Copy ${email}`}
      onClick={copy}
      onMouseEnter={() => {
        isHovering.current = true;
        setCursorText("copy");
      }}
      onMouseLeave={() => {
        isHovering.current = false;
        setCursorText("");
      }}
    >
      <span className={classes.emailLine}>
        <ScrambleText text={local} />
      </span>
      <span className={classes.emailLine}>
        <span className={classes.at}>
          <ScrambleText text="@" scrambleMs={700 + local.length * 55} />
        </span>
        <ScrambleText text={domain} scrambleMs={700 + (local.length + 1) * 55} />
      </span>
    </button>
  );
}
