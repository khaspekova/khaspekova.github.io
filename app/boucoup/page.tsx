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
  OUTCOME_IMAGE,
  PARENT_FLOW_IMAGE,
  PROBLEM,
  REGISTRATION_IMAGES,
  RESEARCH,
  ROLE,
  SYSTEM,
  TEAM,
  TESTING,
  THEME_IMAGES,
  TextBlock,
  USER_FLOW_IMAGE,
} from "@/content/boucoup";

// Boucoup case page (Figma node 28:7471). Text blocks are 580px wide; each
// is followed 56px below by a picture, and the next text starts 120px after.

function Text({ title, lines }: TextBlock) {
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

        <Text {...PROBLEM} />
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

        <Text {...RESEARCH} />
        {/* the same screens in four client themes, full width */}
        <div className={`${classes.fullBleed} ${classes.themes}`}>
          <div className={classes.themesTrack}>
            {THEME_IMAGES.map((img, i) => (
              <div key={img.src} className={classes[`theme${i + 1}`]}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={1072}
                  height={1060}
                  sizes="25vw"
                />
              </div>
            ))}
          </div>
        </div>

        <div className={classes.textGroup}>
          <Text {...IDEA} />
          <Text {...SYSTEM} />
        </div>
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

        <Text {...TESTING} />
        {/* parent flow map, full width */}
        <div className={`${classes.fullBleed} ${classes.parentFlow}`}>
          <Image
            src={PARENT_FLOW_IMAGE.src}
            alt={PARENT_FLOW_IMAGE.alt}
            width={3426}
            height={2006}
            sizes="100vw"
          />
        </div>

        <Text {...BUILDING} />
        {/* dark card with the admin panel */}
        <div className={`${classes.card} ${classes.dark} ${classes.admin}`}>
          <div className={classes.adminLogin}>
            <Image
              src={ADMIN_IMAGES.login.src}
              alt={ADMIN_IMAGES.login.alt}
              width={2880}
              height={1800}
              sizes="(max-width: 1280px) 82vw, 965px"
            />
          </div>
          <div className={classes.adminTransfers}>
            <Image
              src={ADMIN_IMAGES.transfers.src}
              alt={ADMIN_IMAGES.transfers.alt}
              width={2880}
              height={1800}
              sizes="(max-width: 1280px) 37vw, 438px"
            />
          </div>
          <div className={classes.adminReporting}>
            <Image
              src={ADMIN_IMAGES.reporting.src}
              alt={ADMIN_IMAGES.reporting.alt}
              width={2880}
              height={1800}
              sizes="(max-width: 1280px) 37vw, 438px"
            />
          </div>
        </div>

        {/* outcome text with the phone cut-out next to it, 48px below */}
        <section className={classes.outcome}>
          <Text {...OUTCOME} />
          <div className={classes.outcomeShape}>
            <div className={classes.outcomePhone}>
              <Image
                src={OUTCOME_IMAGE.src}
                alt={OUTCOME_IMAGE.alt}
                width={2048}
                height={1091}
                sizes="1400px"
              />
            </div>
          </div>
        </section>
      </div>
      <CaseNav current="/boucoup" />
    </>
  );
}
