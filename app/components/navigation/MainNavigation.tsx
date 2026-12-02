"use client";

import classes from "@/styles/MainNavigation.module.css";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useScrollContext } from "@/hooks/useScrollContext";
import { PILL_NAV_ITEMS, PillNavItem } from "@/content/navigation";

// Header bar (like marcellozanetta.com): name on the left, a green dot with
// the time (Berlin) in the middle, links on the right. Mono, uppercase, white.

const TIME_ZONE = "Europe/Berlin";

const formatTime = () =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: TIME_ZONE,
  }).format(new Date());

function LocalTime() {
  // the time is only known in the browser, so it appears after loading
  // (otherwise the built page would show the time of the build)
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatTime());
    tick();
    const timer = setInterval(tick, 10_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className={classes.clock}>
      <span className={classes.dot} aria-hidden="true" />
      <time className={classes.time}>{time ?? " "}</time>
    </p>
  );
}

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

  // a thin line under the bar once it floats over content
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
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
    <header className={`${classes.header} ${isScrolled ? classes.scrolled : ""}`}>
      <nav className={classes.bar}>
        <Link href="/" className={classes.name}>
          Kristina Khaspekova
        </Link>

        <LocalTime />

        <ul className={classes.links}>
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
    </header>
  );
}
