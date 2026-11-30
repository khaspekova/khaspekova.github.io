"use client";

import classes from "@/styles/MainNavigation.module.css";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useScrollContext } from "@/hooks/useScrollContext";
import { PILL_NAV_ITEMS, PillNavItem } from "@/content/navigation";

export default function MainNavigation() {
  const { scrollToRef, setActiveSection } = useScrollContext();
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
    }
  }, [pathname, setActiveSection]);

  // give the pill a solid background once it floats over content
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const path = pathname.replace(/\/$/, "") || "/";

  // "Selected works" scrolls to the projects (going home first if needed),
  // Experience and Contact are their own pages
  const goTo = (item: PillNavItem) => {
    if (item.id !== "works") {
      router.push(item.href);
      return;
    }
    if (path !== "/") {
      router.push("/");
      setTimeout(() => {
        scrollToRef("works");
        setActiveSection("works");
      }, 100);
    } else {
      scrollToRef("works");
      setActiveSection("works");
    }
  };

  const isActive = (item: PillNavItem) =>
    item.id === "works" ? path === "/" : path === item.href;

  return (
    <nav className={classes.nav}>
      <ul className={`${classes.pill} ${isScrolled ? classes.scrolled : ""}`}>
        {PILL_NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className={`${classes.item} ${
                isActive(item) ? classes.active : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                goTo(item);
              }}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
