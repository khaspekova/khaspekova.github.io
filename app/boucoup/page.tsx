import Image from "next/image";

import classes from "@/styles/Boucoup.module.css";

import CaseNav from "@/components/CaseNav";
import ScrambleText from "@/components/UI/ScrambleText";
import {
  ADMIN_IMAGES,
  BUILDING,
  HERO_IMAGE,
  IDEA,
  INTRO,
  OUTCOME,
  PARENT_FLOW_IMAGE,
  PROBLEM,
  REGISTRATION_IMAGES,
  RESEARCH,
  ROLE,
  SIGNING_UP,
  SYSTEM,
  TEAM,
  TESTING,
  TESTING_IMAGES,
  THEMES_IMAGE,
  RichTextBlock,
  USER_FLOW_IMAGE,
} from "@/content/boucoup";

// Boucoup case page (Figma node 28:7471). Text blocks are 580px wide; each
// is followed 56px below by a picture, and the next text starts 120px after.

function Text({ title, lines }: RichTextBlock) {
  return (
    <div className={classes.text}>
      <h2 className={classes.heading}>
        <ScrambleText text={title} />
      </h2>
      <div className={classes.body}>
        {lines.map((line, i) => (
          <p key={i}>{line || " "}</p>
        ))}
      </div>
    </div>
  );
}

export default function Boucoup() {
  return (
    <>
      <div className={classes.page}>
        {/* title, description, role and team */}
        <section className={classes.intro}>
          <div className={classes.introTop}>
            <a
              href={INTRO.link}
              target="_blank"
              rel="noopener noreferrer"
              className={classes.titleLink}
            >
              <h1>
                <ScrambleText text={INTRO.title} />
              </h1>
              <Image
                src="/images/boucoup/v2/arrow-up-right-28.svg"
                alt=""
                width={28}
                height={28}
              />
            </a>
            <p className={classes.description}>{INTRO.description}</p>
          </div>
          <div className={classes.meta}>
            <Text {...ROLE} />
            <Text {...TEAM} />
          </div>
        </section>

        {/* dark card with the app screens */}
        <div className={`${classes.card} ${classes.dark} ${classes.hero}`}>
          <div className={classes.heroImage}>
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              width={2624}
              height={1440}
              sizes="(max-width: 1280px) 84vw, 990px"
              priority
            />
          </div>
        </div>

        {/* problem and research follow each other, 45px apart */}
        <div className={classes.textPair}>
          <Text {...PROBLEM} />
          <Text {...RESEARCH} />
        </div>
        {/* light blue full-width band with the user flow */}
        <div className={`${classes.fullBleed} ${classes.band}`}>
          <div className={classes.userFlow}>
            <Image
              src={USER_FLOW_IMAGE.src}
              alt={USER_FLOW_IMAGE.alt}
              width={1672}
              height={941}
              sizes="90vw"
            />
          </div>
        </div>

        <Text {...IDEA} />
        {/* registration flow screens */}
        <div className={`${classes.card} ${classes.registration}`}>
          {REGISTRATION_IMAGES.map((img, i) => (
            <div key={img.src} className={classes[`reg${i + 1}`]}>
              <Image
                src={img.src}
                alt={img.alt}
                width={380}
                height={812}
                sizes="(max-width: 1280px) 17vw, 200px"
              />
            </div>
          ))}
        </div>

        <Text {...SYSTEM} />
        {/* the app in three client themes, dark band the full width */}
        <div className={`${classes.fullBleed} ${classes.themes}`}>
          <Image
            src={THEMES_IMAGE.src}
            alt={THEMES_IMAGE.alt}
            width={2560}
            height={1218}
            sizes="100vw"
          />
        </div>

        <Text {...TESTING} />
        {/* four cards, two by two */}
        <div className={classes.grid}>
          {TESTING_IMAGES.map((img) => (
            <div key={img.src} className={classes.tile}>
              <Image
                src={img.src}
                alt={img.alt}
                width={1160}
                height={1280}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 46vw, 580px"
              />
            </div>
          ))}
        </div>

        <Text {...BUILDING} />
        {/* admin panel: member profile, then reporting and quick start */}
        <div className={classes.grid}>
          <div className={`${classes.tile} ${classes.tileWide}`}>
            <Image
              src={ADMIN_IMAGES.profile.src}
              alt={ADMIN_IMAGES.profile.alt}
              width={2360}
              height={1280}
              sizes="(max-width: 1280px) 92vw, 1180px"
            />
          </div>
          {[ADMIN_IMAGES.reporting, ADMIN_IMAGES.quickStart].map((img) => (
            <div key={img.src} className={classes.tile}>
              <Image
                src={img.src}
                alt={img.alt}
                width={1160}
                height={1280}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 46vw, 580px"
              />
            </div>
          ))}
        </div>

        <Text {...SIGNING_UP} />
        {/* parent flow map and the login flow, full width */}
        <div className={`${classes.fullBleed} ${classes.parentFlow}`}>
          <Image
            src={PARENT_FLOW_IMAGE.src}
            alt={PARENT_FLOW_IMAGE.alt}
            width={2560}
            height={1774}
            sizes="100vw"
          />
        </div>

        <Text {...OUTCOME} />
      </div>
      <CaseNav current="/boucoup" />
    </>
  );
}
