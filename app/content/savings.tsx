// Saving feature case page texts (a shorter cut of Figma node 104:5228).
// A text block is a grey mono heading and lines of body text.

import type { TextBlock } from "@/content/boucoup";

export const INTRO = {
  title: "Saving goals",
  description:
    "is how teens save in Boucoup. A teen picks something they want, a parent can suggest a goal or add money, and both watch it fill up. I designed it end to end, from the hypothesis to the changes we made after launch.",
};

export const ROLE: TextBlock = {
  title: "Role",
  lines: [
    "Lead designer: research, interaction and UI, prototyping, usability testing.",
  ],
};

export const TEAM: TextBlock = {
  title: "Team",
  lines: ["Product Manager, Engineering team, UX Copywriter"],
};

export const ABOUT: TextBlock = {
  title: "About the project",
  lines: [
    "After the MVP launch, families opened an account and didn't come back. Teens had no way to put money aside for something specific, and parents had no way to teach them how. My bet was simple: a reason to save would be a reason to come back.",
  ],
};

export const PICTURE: TextBlock = {
  title: "A picture, not a number",
  lines: [
    "Teens lit up when they could see their goal, so every goal starts with a picture. After testing with nine parent-child pairs, I made the pictures bigger and the way from the dashboard to a goal shorter.",
  ],
};

export const OWNERS: TextBlock = {
  title: "One goal, two owners",
  lines: [
    "A parent can suggest a goal and add money, but the goal belongs to the teen. Both see the same progress, and the parent gets a notification when something moves.",
  ],
};

export const HIDING: TextBlock = {
  title: "Hiding the bank",
  lines: [
    "Several bank accounts had to sit behind one simple feature. I nested them inside Goals, so nobody has to think about account structures to save for a longboard.",
  ],
};

export const OUTCOME: TextBlock = {
  title: "Outcome",
  lines: [
    "In the first week, 34% of users started using Goals, and retention grew from 70% to 76% in five months. A reason to save turned out to be a reason to come back.",
  ],
};

// Every picture is a Figma block exported whole (2x) with its card
// background, so it only has to be shown at full width.
const DIR = "/images/savings/v3";

// a whole-row card (1180px wide in Figma)
export const HERO_IMAGE = {
  src: `${DIR}/hero.jpg`,
  width: 2360,
  height: 1208,
  alt: "Four teen app screens: a goal from Mom, goal details, a transfer and a reached goal",
};

// two 580 x 640 cards side by side
export const FEATURE_IMAGES = [
  {
    src: `${DIR}/feature-states.jpg`,
    alt: "Saving Goals card states for parent and kid: loading, default, in progress, notification",
  },
  {
    src: `${DIR}/feature-cards.jpg`,
    alt: "Goal cards: not started, in progress and reached",
  },
];

export const OWNER_IMAGES = [
  {
    src: `${DIR}/owners-list.jpg`,
    alt: "Parent app: the child's active goals",
  },
  {
    src: `${DIR}/owners-reached.jpg`,
    alt: "Parent app: Allison reached her New Longboard goal",
  },
];

export const BANK_IMAGE = {
  src: `${DIR}/bank.jpg`,
  width: 2360,
  height: 1208,
  alt: "Saving goals inside the account screens",
};
