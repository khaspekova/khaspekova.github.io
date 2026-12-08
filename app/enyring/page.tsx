import Image from "next/image";

import base from "@/styles/Boucoup.module.css";
import classes from "@/styles/Enyring.module.css";

import CaseNav from "@/components/CaseNav";
import ScrambleText from "@/components/UI/ScrambleText";
import CaseVideo from "@/components/CaseVideo";
import LockedCase from "@/components/LockedCase";
import type { TextBlock } from "@/content/boucoup";
import { INTRO, ROLE, TEAM, TEASER, VIDEO } from "@/content/enyring";

// Enyring case page (Figma node 151:43939). Same layout as Boucoup. After the
// video the text fades out into white and a password field sits on it,
// like the paywall on Medium; the password opens the rest.

function Text({ title, lines }: TextBlock) {
  return (
    <div className={base.text}>
      <h2 className={base.heading}>
        <ScrambleText text={title} />
      </h2>
      <div className={base.body}>
        {lines.map((line, i) => (
          <p key={i}>{line || " "}</p>
        ))}
      </div>
    </div>
  );
}

export default function EnyringPage() {
  return (
    <>
      <div className={base.page}>
        {/* title, description, role and team */}
        <section className={base.intro}>
          <div className={base.introTop}>
            <a
              href={INTRO.link}
              target="_blank"
              rel="noopener noreferrer"
              className={base.titleLink}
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
            <p className={base.description}>{INTRO.description}</p>
          </div>
          <div className={base.meta}>
            <Text {...ROLE} />
            <Text {...TEAM} />
          </div>
        </section>

        {/* the video; its first frame (from Figma) shows while it loads */}
        <CaseVideo
          className={classes.video}
          src={VIDEO.src}
          poster={VIDEO.poster}
          label={VIDEO.alt}
        />

        {/* the rest of the case is behind a password */}
        <div className={classes.locked}>
          <LockedCase name="enyring" teaser={TEASER} />
        </div>
      </div>
      <CaseNav current="/enyring" />
    </>
  );
}
