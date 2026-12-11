// Saving feature case page texts (Figma node 104:5228, 2026 redesign).
// A text block is a grey mono heading and lines of body text.

import type { TextBlock } from "@/content/boucoup";

export const INTRO = {
  title: "Saving goals",
  description:
    "is how teens save in Boucoup. A teen picks something they want, a parent can suggest a goal or add money, and both watch it fill up. I designed it end to end, from the hypothesis to the changes we made after launch. 34% adoption in the first week. Retention from 70% to 76% in five months.",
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

export const PROBLEM: TextBlock = {
  title: "The problem",
  lines: [
    "After the MVP launch, families opened an account and didn't come back. The app gave them nothing to come back for: teens had no way to put money aside for something specific, and parents had no way to teach them how. My bet was simple: a reason to save would be a reason to come back. Before designing anything, my PM and I agreed how we'd know: task success and adoption first, retention after.",
  ],
};

export const FAMILIES: TextBlock = {
  title: "What families told us",
  lines: [
    "I looked at competitors and talked to families. Most apps either felt built for adults or treated teens' savings as an afterthought. Teens lit up when they could see their goal; parents wanted to see what was going on and keep a hand on it. Teens save for a picture, not a number.",
  ],
};

export const ONE_FEATURE: TextBlock = {
  title: "One feature, not five",
  lines: [
    "With our PM, I shaped one feature: Goals. Subgoals and rewards were tempting, but every extra rule was one more thing a teen had to understand. We wrote them down for later and shipped the simple version.",
  ],
};

export const OWNERS: TextBlock = {
  title: "One goal, two owners",
  lines: [
    'A parent can suggest a goal ("Mom set a saving goal for you") and add money, but the goal belongs to the teen. Both see the same progress, and the parent gets a notification when something moves.',
  ],
};

export const HIDING: TextBlock = {
  title: "Hiding the bank",
  lines: [
    "Underneath, several bank accounts had to sit behind one simple feature. I nested them inside Goals, so the main screen stays clean and nobody has to think about account structures to save for a longboard.",
  ],
};

export const TESTING: TextBlock = {
  title: "Testing",
  lines: [
    "I tested with nine parent-child pairs. Teens loved the goal pictures but kept losing track of their progress. So the pictures got bigger, and the way from the dashboard to a goal got shorter.",
  ],
};

export const AFTER: TextBlock = {
  title: "After launch",
  lines: [
    "The data pointed to the next round: I reworked the dashboard structure and the goal cards. Next on the list are subgoals and light gamification, because our hardest user is still a teen.",
  ],
};

export const OUTCOME: TextBlock = {
  title: "Outcome",
  lines: [
    "In the first week, 34% of users started using Goals, and retention grew from 70% to 76% in five months. A reason to save turned out to be a reason to come back. Next time, I'd run quick corridor tests earlier; it would have saved engineering time. What worked was bringing engineers in from the start.",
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

export const RESEARCH_IMAGE = {
  src: `${DIR}/research.jpg`,
  width: 2360,
  height: 1294,
  alt: "Research: competitive analysis, interview questions, feature brief and a teen persona",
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

// full width (1278 x 781 in Figma)
export const FLOW_IMAGE = {
  src: `${DIR}/flow.jpg`,
  width: 2556,
  height: 1562,
  alt: "Goals user flows: parent request, child flow and goal set-up",
};

export const AFTER_IMAGE = {
  src: `${DIR}/after.jpg`,
  width: 2360,
  height: 1486,
  alt: "Reworked screens: create a goal, review, past goal, active goals and goal details",
};
