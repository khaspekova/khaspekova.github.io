"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import classes from "@/styles/HomeItem.module.css";

import { HomeSection } from "@/content/home";
import { useCursorContext } from "@/hooks/useCursorContext";
import ScrambleText from "@/components/UI/ScrambleText";
import PalettePuzzle from "@/components/PalettePuzzle";

// second-level headings decode faster than the page headings; the grey part
// starts once the first part is done, so the letters run on left to right
const SUB_SCRAMBLE_MS = 400;
const SUB_LETTER_MS = 25;

// title and description; on phones they open the case too (like the
// picture). On desktop the link is switched off in CSS, and it is kept out
// of the tab order because the picture is already a link to the same page
function TextTop({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  if (!href) return <div className={classes.textTop}>{children}</div>;
  return (
    <Link
      href={href}
      className={`${classes.textTop} ${classes.textLink}`}
      tabIndex={-1}
    >
      {children}
    </Link>
  );
}

interface HomeItemProps extends HomeSection {
  num: number;
}

export default function HomeItem({
  num,
  title,
  company,
  href,
  img,
  description,
  externalUrl,
  externalLabel,
  cursorText,
}: HomeItemProps) {
  const { setCursorText } = useCursorContext();

  // phones have no cursor, so "coming soon" is shown as a badge on the
  // picture while it passes the middle of the screen (like the "VIEW" badge
  // on marcellozanetta.com). The badge is only visible on touch screens.
  const imageRef = useRef<HTMLElement | null>(null);
  const [inFocus, setInFocus] = useState(false);

  useEffect(() => {
    const el = imageRef.current;
    if (!cursorText || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInFocus(entry.isIntersecting),
      // the middle 40% of the screen
      { rootMargin: "-30% 0px -30% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [cursorText]);

  const badge = cursorText && (
    <span
      className={`${classes.badge} ${inFocus ? classes.badgeVisible : ""}`}
      aria-hidden="true"
    >
      {cursorText}
    </span>
  );

  const image = (
    <Image
      src={img.src}
      alt={`${title} · ${company}`}
      width={1760}
      height={1140}
      sizes="(max-width: 768px) 100vw, 880px"
      loading={img.isPriorityImage ? "eager" : "lazy"}
      priority={img.isPriorityImage}
      className={img.darkenOnHover ? classes.darkenOnHover : undefined}
    />
  );

  // the picture is grey (luminosity, as in Figma); on hover its phones and
  // screens get their colours back: colour copies of them fade in on top
  const hoverLayers = img.hoverLayers?.map((layer) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={layer.src}
      className={classes.hoverLayer}
      src={layer.src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      style={{
        left: layer.left,
        top: layer.top,
        width: layer.width,
        height: layer.height ?? "auto",
        borderRadius: layer.radius,
      }}
    />
  ));

  // a screen recording of the app, put exactly over the phone in the picture
  const video = img.video && (
    <video
      className={classes.phoneVideo}
      src={img.video.src}
      poster={img.video.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );

  const imageHoverProps = cursorText
    ? {
        onMouseEnter: () => setCursorText(cursorText),
        onMouseLeave: () => setCursorText(""),
      }
    : {};

  return (
    <article className={classes.homeItem}>
      <div className={classes.info}>
        <p className={classes.number}>
          <ScrambleText
            text={`${String(num).padStart(2, "0")}/`}
            scrambleMs={SUB_SCRAMBLE_MS}
            letterMs={SUB_LETTER_MS * 3}
          />
        </p>

        <div className={classes.text}>
          <TextTop href={href}>
            <h2 className={classes.title}>
              <ScrambleText
                text={title}
                scrambleMs={SUB_SCRAMBLE_MS}
                letterMs={SUB_LETTER_MS}
              />{" "}
              ·{" "}
              <span className={classes.company}>
                <ScrambleText
                  text={company}
                  scrambleMs={SUB_SCRAMBLE_MS + title.length * SUB_LETTER_MS}
                  letterMs={SUB_LETTER_MS}
                />
              </span>
            </h2>
            <p className={classes.description}>{description}</p>
          </TextTop>

          {externalUrl && (
            <div className={classes.live}>
              <span>See it live:</span>
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={classes.liveLink}
              >
                <span>{externalLabel ?? "visit site"}</span>
                <Image
                  src="/icons/arrow-up-right-20.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </a>
            </div>
          )}
        </div>
      </div>

      {href ? (
        <Link
          href={href}
          className={classes.image}
          ref={(el) => {
            imageRef.current = el;
          }}
          {...imageHoverProps}
        >
          {image}
          {hoverLayers}
          {img.palette && <PalettePuzzle />}
          {video}
          {badge}
        </Link>
      ) : (
        <div
          className={classes.image}
          ref={(el) => {
            imageRef.current = el;
          }}
          {...imageHoverProps}
        >
          {image}
          {hoverLayers}
          {img.palette && <PalettePuzzle />}
          {video}
          {badge}
        </div>
      )}
    </article>
  );
}
