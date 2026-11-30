import Image from "next/image";

import classes from "@/styles/Home.module.css";

import ScrambleText from "@/components/UI/ScrambleText";

// Figma node 1:25919: logo, name, role and short bio
export default function HeroSection() {
  return (
    <div className={classes.hero}>
      <Image
        src="/images/logo_kha.svg"
        alt="Kristina Khaspekova"
        width={235}
        height={100}
        className={classes.logo}
        priority
      />
      <div className={classes.heroText}>
        <div className={classes.name}>
          <p className={classes.nameTitle}>
            <ScrambleText text="Kristina K." />
          </p>
          <p className={classes.nameRole}>Product Designer</p>
        </div>
        <p className={classes.bio}>
          8+ years of product design, experience across internal tooling,
          financial platforms and apps that control connected hardware. A
          degree in interaction design, a start in crypto and conversion
          design, and lately all in on AI: prototyping in code and shipping
          design changes alongside engineers.
        </p>
      </div>
    </div>
  );
}
