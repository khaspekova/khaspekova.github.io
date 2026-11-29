"use client";

import { usePathname } from "next/navigation";

import classes from "@/styles/Footer.module.css";

import { useScrollContext } from "@/hooks/useScrollContext";

// Figma nodes 7:7314 (home), 7:7299 (experience), 7:7085 (contact).
// LinkedIn/CV links are hidden in the footer in Figma; they live on the
// contact page. The old big email block lives in UI/VectorEmail.tsx.
export default function Footer() {
  const pathname = usePathname();
  const { sectionsRefs } = useScrollContext();

  const isHome = pathname === "/";
  const path = pathname.replace(/\/$/, "");
  const isContact = path === "/contact";
  const isExperience = path === "/experience";

  if (!isHome && !isContact && !isExperience) return null;

  return (
    <footer
      id={isHome ? "contact" : undefined}
      className={classes.footer}
      ref={
        isHome ? (sectionsRefs.contact as React.Ref<HTMLElement>) : undefined
      }
    >
      <p>©2026</p>
      <p>woofty doofty ⌾︎︎︎</p>
    </footer>
  );
}
