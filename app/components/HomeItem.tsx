"use client";

import Link from "next/link";
import Image from "next/image";

import classes from "@/styles/HomeItem.module.css";

import { HomeSection } from "@/content/home";
import { useCursorContext } from "@/hooks/useCursorContext";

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

  const image = (
    <Image
      src={img.src}
      alt={`${title} · ${company}`}
      width={1760}
      height={1140}
      sizes="(max-width: 768px) 100vw, 880px"
      loading={img.isPriorityImage ? "eager" : "lazy"}
      priority={img.isPriorityImage}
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
        <p className={classes.number}>{String(num).padStart(2, "0")}/</p>

        <div className={classes.text}>
          <div className={classes.textTop}>
            <h2 className={classes.title}>
              {title} · <span className={classes.company}>{company}</span>
            </h2>
            <p className={classes.description}>{description}</p>
          </div>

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
        <Link href={href} className={classes.image} {...imageHoverProps}>
          {image}
        </Link>
      ) : (
        <div className={classes.image} {...imageHoverProps}>
          {image}
        </div>
      )}
    </article>
  );
}
