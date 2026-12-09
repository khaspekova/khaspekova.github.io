/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import Image from "next/image";

import base from "@/styles/Boucoup.module.css";
import classes from "@/styles/DesignSystem.module.css";

import CaseNav from "@/components/CaseNav";
import ScrambleText from "@/components/UI/ScrambleText";
import type { TextBlock } from "@/content/boucoup";
import {
  ACCESSIBILITY,
  ATOMS,
  BOARD,
  CHECKLIST_IMAGE,
  COLLAGE_IMAGE,
  HANDOFF,
  HANDOFF_IMAGES,
  HERO_IMAGE,
  INTRO,
  LOOKING,
  OUTCOME,
  PROBLEM,
  ROLE,
  SIMPLE,
  TEAM,
  TOKENS_IMAGE,
} from "@/content/system";

// Design system case page (Figma node 131:5230). Same layout as Boucoup:
// 580px text blocks and 1180px picture cards; pictures sit in % of a card.

// "**bold**" parts of a line are shown in semibold
function Line({ text }: { text: string }) {
  return (
    <>
      {text
        .split("**")
        .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

function Text({ title, lines }: TextBlock) {
  return (
    <div className={base.text}>
      <h2 className={base.heading}>
        <ScrambleText text={title} />
      </h2>
      <div className={`${base.body} ${classes.body}`}>
        {lines.map((line, i) => (
          <p key={i}>{line ? <Line text={line} /> : " "}</p>
        ))}
      </div>
    </div>
  );
}

// a white rounded app icon
function Icon({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return <div className={`${classes.icon} ${className}`}>{children}</div>;
}

export default function DesignSystem() {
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

        {/* dark card with the components */}
        <div className={`${base.card} ${base.dark} ${classes.hero}`}>
          <Image
            {...HERO_IMAGE}
            alt={HERO_IMAGE.alt}
            sizes="(max-width: 1280px) 92vw, 1180px"
            priority
          />
        </div>

        <Text {...PROBLEM} />
        <div className={classes.afterText}>
          <Text {...LOOKING} />
        </div>
        {/* grey full-width band with the checklist */}
        <div className={`${base.fullBleed} ${classes.band}`}>
          <div className={classes.checklist}>
            <Image
              {...CHECKLIST_IMAGE}
              alt={CHECKLIST_IMAGE.alt}
              sizes="(max-width: 1280px) 74vw, 945px"
            />
          </div>
        </div>

        <Text {...ATOMS} />
        {/* token chain diagram on white */}
        <div className={classes.tokens}>
          <Image
            {...TOKENS_IMAGE}
            alt={TOKENS_IMAGE.alt}
            sizes="(max-width: 1280px) 92vw, 1182px"
          />
        </div>

        <Text {...SIMPLE} />
        {/* six coloured tiles with parts of the system */}
        <div className={`${base.card} ${classes.collage}`}>
          <Image
            {...COLLAGE_IMAGE}
            alt={COLLAGE_IMAGE.alt}
            sizes="(max-width: 1280px) 92vw, 1181px"
          />
        </div>

        <Text {...ACCESSIBILITY} />
        {/* style board: app screen, type scale, colours, icons */}
        <div className={`${base.fullBleed} ${classes.board}`}>
          <div className={classes.boardInner}>
            <div className={classes.appScreen}>
              <Image
                {...BOARD.appScreen}
                alt={BOARD.appScreen.alt}
                sizes="(max-width: 1280px) 23vw, 290px"
              />
            </div>

            <div className={classes.cream} />
            <div className={classes.blue} />
            <div className={classes.light} />
            <div className={classes.white} />
            <div className={classes.black} />

            {BOARD.type.map((t, i) => (
              <Fragment key={t.name}>
                <p className={classes[`type${i + 1}`]}>{t.name}</p>
                <div className={`${classes.spec} ${classes[`spec${i + 1}`]}`}>
                  <p>font-size: {t.size}</p>
                  <p>font-height: {t.height}</p>
                  <p>font weight: {t.weight}</p>
                </div>
              </Fragment>
            ))}

            <div className={classes.menu}>
              <Image
                {...BOARD.menu}
                alt={BOARD.menu.alt}
                sizes="(max-width: 1280px) 16vw, 205px"
              />
            </div>

            <div className={`${classes.label} ${classes.labelBlue}`}>
              <p className={classes.labelName}>Blue 400 (Base)</p>
              <p>#2E73E2</p>
            </div>
            <div className={`${classes.label} ${classes.labelBlack}`}>
              <p className={classes.labelName}>Black</p>
              <p>#101010</p>
            </div>

            <Icon className={classes.iconCall}>
              <img className={classes.iconFill} src={BOARD.iconPhone} alt="" />
            </Icon>
            <Icon className={classes.iconMessage}>
              <img className={classes.iconFill} src={BOARD.iconSms} alt="" />
            </Icon>
            <Icon className={classes.iconGa}>
              <span className={classes.keyFull}>
                <img src={BOARD.iconKey} alt="" />
              </span>
              <span className={classes.keyCrop}>
                <img src={BOARD.iconKey} alt="" />
              </span>
              <span className={classes.gaWrap}>
                <img src={BOARD.iconGa} alt="" />
              </span>
            </Icon>
            <Icon className={classes.iconQuestions}>
              <span className={classes.keyFull}>
                <img src={BOARD.iconKey} alt="" />
              </span>
            </Icon>
          </div>
        </div>

        <Text {...HANDOFF} />
        {/* tokens and code snippets in the Figma file, two cards */}
        <div className={base.grid}>
          {HANDOFF_IMAGES.map((img) => (
            <div key={img.src} className={base.tile}>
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
        <Text {...OUTCOME} />
      </div>
      <CaseNav current="/design-system" />
    </>
  );
}
