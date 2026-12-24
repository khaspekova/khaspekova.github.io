import Image from "next/image";

import base from "@/styles/Boucoup.module.css";
import classes from "@/styles/Savings.module.css";

import CaseNav from "@/components/CaseNav";
import ScrambleText from "@/components/UI/ScrambleText";
import type { TextBlock } from "@/content/boucoup";
import {
  ABOUT,
  BANK_IMAGE,
  FEATURE_IMAGES,
  HERO_IMAGE,
  HIDING,
  INTRO,
  OUTCOME,
  OWNER_IMAGES,
  OWNERS,
  PICTURE,
  ROLE,
  TEAM,
} from "@/content/savings";

// Saving feature case page (a shorter cut of Figma node 104:5228). Same layout as Boucoup:
// 580px text blocks, 1180px pictures (one per row or two side by side).

function Text({ title, lines }: TextBlock) {
  return (
    <div className={base.text}>
      <h2 className={base.heading}>
        <ScrambleText text={title} />
      </h2>
      <div className={base.body}>
        {lines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}

// one picture across the whole 1180px row
function Wide({
  image,
  priority,
}: {
  image: { src: string; width: number; height: number; alt: string };
  priority?: boolean;
}) {
  return (
    <div className={base.grid}>
      <div className={`${base.tile} ${base.tileWide}`}>
        <Image
          {...image}
          alt={image.alt}
          sizes="(max-width: 1280px) 92vw, 1180px"
          priority={priority}
        />
      </div>
    </div>
  );
}

// two 580 x 640 pictures side by side
function Pair({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className={base.grid}>
      {images.map((img) => (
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

        <Wide image={HERO_IMAGE} priority />

        {/* what it is about, then the three highlights */}
        <div className={base.textGroup}>
          <Text {...ABOUT} />
          <Text {...PICTURE} />
        </div>
        <Pair images={FEATURE_IMAGES} />

        <Text {...OWNERS} />
        <Pair images={OWNER_IMAGES} />

        <Text {...HIDING} />
        <Wide image={BANK_IMAGE} />

        {/* in Figma the outcome sits 56px under the last picture */}
        <div className={classes.outcome}>
          <Text {...OUTCOME} />
        </div>
      </div>
      <CaseNav current="/saving-feature" />
    </>
  );
}
