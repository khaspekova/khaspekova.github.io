"use client";

import { useEffect, useState } from "react";

import classes from "@/styles/Home.module.css";

import { useScrollContext } from "@/hooks/useScrollContext";
import { HOME_SECTIONS, PROJECT_FILTERS } from "@/content/home";
import HeroSection from "@/components/HeroSection";
import HomeItem from "@/components/HomeItem";

// About, publications and the big contact block were removed from the home
// page in the 2026 redesign. Their components (About.tsx, Publicity.tsx,
// UI/VectorEmail.tsx) are kept in the project and can be added back here.

export default function HomePage() {
  const { sectionsRefs, setActiveSection } = useScrollContext();
  const [filter, setFilter] =
    useState<(typeof PROJECT_FILTERS)[number]["id"]>("all");

  // project numbers stay the same (01–05) whichever filter is selected
  const projects = HOME_SECTIONS.map((item, index) => ({
    ...item,
    num: index + 1,
  })).filter((item) => filter === "all" || item.categories.includes(filter));

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    Object.keys(sectionsRefs).forEach((id) => {
      const ref = sectionsRefs[id as keyof typeof sectionsRefs];
      if (ref.current) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          },
          {
            root: null,
            rootMargin: id === "contact" ? "0px" : "0px 0px -60% 0px",
            threshold: id !== "contact" ? 0.2 : 0.8,
          },
        );
        observer.observe(ref.current);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionsRefs, setActiveSection]);

  return (
    <div className={classes.homeContainer}>
      {/* The orange gradient (Figma node 1:25937) is hidden on the home page
          in Figma; to bring it back, add here:
          <div className={classes.gradient} aria-hidden="true">
            <img src="/images/home/gradient_noise.jpg" alt="" />
          </div> */}

      <section ref={sectionsRefs.home} id="home">
        <HeroSection />
      </section>

      <hr className={classes.divider} />

      {/* project filters (Figma node 5:5591) */}
      <div className={classes.filters} role="tablist" aria-label="Filter projects">
        {PROJECT_FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            className={`${classes.filter} ${
              filter === tab.id ? classes.filterActive : ""
            }`}
            onClick={() => setFilter(tab.id)}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <section
        ref={sectionsRefs.works}
        id="works"
        className={classes.works}
      >
        {projects.map((item) => (
          <HomeItem key={item.company + item.title} {...item} />
        ))}
      </section>
    </div>
  );
}
