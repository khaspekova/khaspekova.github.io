import type { Metadata } from "next";

import homeClasses from "@/styles/Home.module.css";
import classes from "@/styles/Experience.module.css";

import ScrambleText from "@/components/UI/ScrambleText";

import {
  EDUCATION,
  EXPERIENCE_INTRO,
  ExperienceEntry,
  TALKS,
  WORK,
} from "@/content/experience";

// entry titles decode faster than the section headings; the grey part
// starts once the first part is done
const SUB_SCRAMBLE_MS = 400;
const SUB_LETTER_MS = 25;

export const metadata: Metadata = {
  title: "Experience - Kristina Khaspekova",
};

function Entry({ period, title, place, roles, description }: ExperienceEntry) {
  return (
    <div className={classes.entry}>
      <p className={classes.period}>
        {/* "present" is set in regular Geist, the years in Geist Mono */}
        {period.endsWith("present") ? (
          <>
            {period.slice(0, -"present".length)}
            <span className={classes.periodWord}>present</span>
          </>
        ) : (
          period
        )}
      </p>
      <div className={classes.details}>
        <h3 className={classes.title}>
          <ScrambleText
            text={title}
            scrambleMs={SUB_SCRAMBLE_MS}
            letterMs={SUB_LETTER_MS}
          />
          {place && (
            <>
              {" · "}
              <span className={classes.place}>
                <ScrambleText
                  text={place}
                  scrambleMs={SUB_SCRAMBLE_MS + title.length * SUB_LETTER_MS}
                  letterMs={SUB_LETTER_MS}
                />
              </span>
            </>
          )}
        </h3>
        {roles?.map((role) => (
          <p key={role.title} className={classes.role}>
            {role.title}
            {role.period && (
              <span className={classes.rolePeriod}>{role.period}</span>
            )}
          </p>
        ))}
        {description && (
          <p>
            {description.map((line, i) => (
              <span key={i} className={classes.line}>
                {line}
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

// Experience page (Figma node 7:6779). The footer is rendered by Footer.tsx.
export default function ExperiencePage() {
  return (
    <div className={homeClasses.homeContainer}>
      {/* the orange gradient is hidden here in Figma; see app/page.tsx
          for how to bring it back */}

      <section className={classes.intro}>
        <h2 className={classes.heading}>
          <ScrambleText text="Experience" />
        </h2>
        <p>{EXPERIENCE_INTRO}</p>
      </section>

      <hr className={classes.divider} />

      <section className={classes.list}>
        {WORK.map((item) => (
          <Entry key={item.title} {...item} />
        ))}
      </section>

      <hr className={classes.divider} />

      <section className={classes.list}>
        <h2 className={classes.heading}>
          <ScrambleText text="Education" />
        </h2>
        {EDUCATION.map((item) => (
          <Entry key={item.title} {...item} />
        ))}
      </section>

      <hr className={classes.divider} />

      <section className={`${classes.list} ${classes.talks}`}>
        <h2 className={classes.heading}>
          <ScrambleText text="Talks & publications" />
        </h2>
        {TALKS.map((item) => (
          <Entry key={item.title} {...item} />
        ))}
      </section>
    </div>
  );
}
