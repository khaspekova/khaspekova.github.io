import Image from "next/image";

import base from "@/styles/Boucoup.module.css";
import classes from "@/styles/Savings.module.css";

import CaseNav from "@/components/CaseNav";
import ScrambleText from "@/components/UI/ScrambleText";
import type { TextBlock } from "@/content/boucoup";
import {
  BUILD_IMAGES,
  BUILDING,
  COMPARE_IMAGES,
  FLOW_IMAGE,
  GOAL_IMAGES,
  GOALS,
  HERO_PHONES,
  HIDING,
  INTRO,
  OUTCOME,
  PHONE_FRAME_DIR,
  PROBLEM,
  RESEARCH,
  RESEARCH_IMAGES,
  ROLE,
  TEAM,
  TESTING,
} from "@/content/savings";

// Saving feature case page (Figma node 104:5228). Same layout as Boucoup:
// 580px text blocks and 1180px picture cards; pictures sit in % of a card.

function Text({ title, lines }: TextBlock) {
  return (
    <div className={base.text}>
      <h2 className={base.heading}>
        <ScrambleText text={title} />
      </h2>
      <div className={base.body}>
        {lines.map((line, i) =>
          line.startsWith("- ") ? null : <p key={i}>{line || "\u00a0"}</p>,
        )}
        {lines.some((line) => line.startsWith("- ")) && (
          <ul className={classes.list}>
            {lines
              .filter((line) => line.startsWith("- "))
              .map((line) => (
                <li key={line}>{line.slice(2)}</li>
              ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// a screen inside an iPhone frame (the frame has a hole for the screen)
function Phone({ src, alt, width, height }: (typeof HERO_PHONES)[number]) {
  const part = (name: string) => `${PHONE_FRAME_DIR}/${name}.svg`;
  return (
    <div className={classes.phone}>
      <div className={classes.phoneScreen}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1280px) 18vw, 220px"
          priority
        />
      </div>
      {/* eslint-disable @next/next/no-img-element */}
      <img className={classes.phoneButtons} src={part("buttons")} alt="" />
      <img className={classes.phoneSurround} src={part("surround")} alt="" />
      <img className={classes.phoneBezel} src={part("background")} alt="" />
      <span className={classes.antenna1} />
      <span className={classes.antenna2} />
      <span className={classes.antenna3} />
      <span className={classes.antenna4} />
      <img className={classes.phoneCamera} src={part("camera")} alt="" />
      <img className={classes.phoneSpeaker} src={part("speaker")} alt="" />
      {/* eslint-enable @next/next/no-img-element */}
    </div>
  );
}

export default function SavingPage() {
  return (
    <>
      <div className={base.page}>
        {/* title, description, role and team */}
        <section className={base.intro}>
          <div className={base.introTop}>
            <h1 className={classes.title}>
              <ScrambleText text={INTRO.title} />
            </h1>
            <p className={base.description}>{INTRO.description}</p>
          </div>
          <div className={base.meta}>
            <Text {...ROLE} />
            <Text {...TEAM} />
          </div>
        </section>

        {/* dark card with four phones */}
        <div className={`${base.card} ${base.dark} ${classes.hero}`}>
          <div className={classes.phones}>
            {HERO_PHONES.map((p) => (
              <Phone key={p.src} {...p} />
            ))}
          </div>
        </div>

        <Text {...PROBLEM} />
        {/* dark card with research screenshots */}
        <div className={`${base.card} ${base.dark} ${classes.research}`}>
          <div className={classes.research1}>
            <Image
              {...RESEARCH_IMAGES.main}
              alt={RESEARCH_IMAGES.main.alt}
              sizes="(max-width: 1280px) 60vw, 710px"
            />
          </div>
          <div className={classes.research2}>
            <Image
              {...RESEARCH_IMAGES.side}
              alt={RESEARCH_IMAGES.side.alt}
              sizes="(max-width: 1280px) 72vw, 860px"
            />
          </div>
          <div className={classes.research3}>
            <Image
              {...RESEARCH_IMAGES.side}
              alt={RESEARCH_IMAGES.side.alt}
              sizes="(max-width: 1280px) 72vw, 860px"
            />
          </div>
        </div>

        <Text {...RESEARCH} />
        {/* grey full-width band with other apps */}
        <div className={`${base.fullBleed} ${classes.band}`}>
          {COMPARE_IMAGES.map((img, i) => (
            <div key={img.src} className={classes[`compare${i + 1}`]}>
              <Image
                {...img}
                alt={img.alt}
                sizes="(max-width: 1280px) 50vw, 640px"
              />
            </div>
          ))}
        </div>

        <div className={base.textGroup}>
          <Text {...GOALS} />
          <Text {...HIDING} />
        </div>
        {/* dark card with four goal screens */}
        <div className={`${base.card} ${base.dark} ${classes.goals}`}>
          {GOAL_IMAGES.map((img, i) => (
            <div key={img.src} className={classes[`goal${i + 1}`]}>
              <Image
                {...img}
                alt={img.alt}
                sizes="(max-width: 1280px) 20vw, 240px"
              />
            </div>
          ))}
        </div>

        <Text {...TESTING} />
        {/* user flow, full width */}
        <div className={`${base.fullBleed} ${classes.flow}`}>
          <Image {...FLOW_IMAGE} alt={FLOW_IMAGE.alt} sizes="180vw" />
        </div>

        <Text {...BUILDING} />
        {/* dark card with six screens */}
        <div className={`${base.card} ${base.dark} ${classes.build}`}>
          {BUILD_IMAGES.map((img, i) => (
            <div key={img.src} className={classes[`build${i + 1}`]}>
              <Image
                src={img.src}
                alt={img.alt}
                width={381}
                height={813}
                sizes="(max-width: 1280px) 15vw, 180px"
              />
            </div>
          ))}
        </div>

        <div className={classes.outcome}>
          <Text {...OUTCOME} />
        </div>
      </div>
      <CaseNav current="/saving-feature" />
    </>
  );
}
