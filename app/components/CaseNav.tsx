import Link from "next/link";

import classes from "@/styles/CaseNav.module.css";

import { HOME_SECTIONS } from "@/content/home";

// cases that have their own page, in the order of the home page
const CASES = HOME_SECTIONS.filter((s) => s.href).map((s) => s.href!);

// "← Prev   Next →" under a case; it goes round, so the first case's Prev
// is the last case and the last case's Next is the first one
export default function CaseNav({ current }: { current: string }) {
  const i = CASES.indexOf(current);
  if (i < 0 || CASES.length < 2) return null;
  const prev = CASES[(i - 1 + CASES.length) % CASES.length];
  const next = CASES[(i + 1) % CASES.length];

  return (
    <nav className={classes.nav} aria-label="Other cases">
      <Link href={prev} className={classes.link}>
        <span aria-hidden="true">←</span> Prev
      </Link>
      <Link href={next} className={classes.link}>
        Next <span aria-hidden="true">→</span>
      </Link>
    </nav>
  );
}
