"use client";

import { usePathname } from "next/navigation";

import classes from "@/styles/Footer.module.css";

import { useScrollContext } from "@/hooks/useScrollContext";

// case pages: the content there is full width with 50px side margins
const CASE_PAGES = ["/design-system", "/saving-feature"];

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
  const isCase = CASE_PAGES.includes(path);
  // the new Boucoup page is 1180px wide like home, so it gets the home footer
  const isBoucoup = path === "/boucoup";

  if (!isHome && !isContact && !isExperience && !isCase && !isBoucoup)
    return null;

  return (
    <footer
      id={isHome ? "contact" : undefined}
      className={`${classes.footer} ${isCase ? classes.wide : ""}`}
      ref={
        isHome ? (sectionsRefs.contact as React.Ref<HTMLElement>) : undefined
      }
    >
      <p>©2026</p>
      <p>woofty doofty ⌾︎︎︎</p>
    </footer>
  );
}
