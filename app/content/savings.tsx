// Saving feature case page texts (Figma node 104:5228, 2026 redesign).
// A text block is a grey mono heading and lines of body text.

import type { TextBlock } from "@/content/boucoup";

export const INTRO = {
  title: "Saving feature",
  description:
    "is the Goals feature inside Boucoup. Teens save toward something they actually want, and parents can suggest goals, add money and follow the progress. I designed it end to end, from research to the shipped screens.",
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
    "After the MVP launch, research showed a gap. Teens had nowhere to put money aside for something specific, and parents had no way to teach them how. That hurt satisfaction, and it hurt the numbers.",
  ],
};

export const RESEARCH: TextBlock = {
  title: "Research",
  lines: [
    "I looked at competitors and talked to families. Most apps either felt built for adults or treated kids' savings as an afterthought. Kids responded to seeing their goal: a picture of the thing they wanted. Parents wanted to see what was going on and stay in control.",
  ],
};

export const GOALS: TextBlock = {
  title: "Goals",
  lines: [
    "With our PM, I shaped one feature: Goals. A teen sets a target, and a parent can suggest one and follow the progress. Subgoals and rewards were tempting, so we wrote them down for later instead of shipping them now.",
  ],
};

export const HIDING: TextBlock = {
  title: "Hiding the bank",
  lines: [
    "The tricky part was the banking system underneath: every goal is its own account. I nested those accounts inside Goals, so the main screen stays clean and nobody has to think about account structures to save for a longboard.",
  ],
};

export const TESTING: TextBlock = {
  title: "Testing",
  lines: [
    "I tested with nine parent-child pairs. Kids loved the goal pictures but kept losing track of their progress. So the pictures got bigger, and the way from the dashboard to a goal got shorter.",
  ],
};

export const BUILDING: TextBlock = {
  title: "Building it",
  lines: [
    "Other parts of the product were changing at the same time, so the designs had to keep up. I added the components Goals needed to the design library and built them to be reused beyond it. Next time I'd run quick corridor tests earlier: it would have saved engineering time.",
  ],
};

// lines starting with "- " are shown as a list
export const OUTCOME: TextBlock = {
  title: "Outcome",
  lines: [
    "Business Impact: Demo requests increased from 5 to 20 per week",
    "",
    "User Impact:",
    "- User Engagement: 4% increase in app openings within the first month",
    "- User Satisfaction: 97% positive feedback",
    "- Performance: 3% error rate, with task completion times meeting benchmarks",
  ],
};

const DIR = "/images/savings/v2";

// four teen dashboards in phone frames (first card)
export const HERO_PHONES = [
  { src: `${DIR}/phone-1.png`, width: 761, height: 1625 },
  { src: `${DIR}/phone-2.png`, width: 381, height: 813 },
  { src: `${DIR}/phone-3.png`, width: 381, height: 813 },
  { src: `${DIR}/phone-4.png`, width: 381, height: 813 },
].map((p) => ({ ...p, alt: "Teen app: savings goals on the dashboard" }));

export const PHONE_FRAME_DIR = `${DIR}/dev`;

// research: one big screenshot and two crops of another
export const RESEARCH_IMAGES = {
  main: {
    src: `${DIR}/research-1.png`,
    width: 1866,
    height: 972,
    alt: "Competitor analysis table",
  },
  side: {
    src: `${DIR}/research-2.png`,
    width: 2258,
    height: 736,
    alt: "Research findings",
  },
};

// grey band: four research screenshots
export const COMPARE_IMAGES = [
  { src: `${DIR}/compare-1.png`, width: 3669, height: 3314 },
  { src: `${DIR}/compare-2.png`, width: 2342, height: 1516 },
  { src: `${DIR}/compare-3.png`, width: 1280, height: 772 },
  { src: `${DIR}/compare-4.png`, width: 2334, height: 1452 },
].map((p) => ({ ...p, alt: "Savings apps from other banks" }));

export const GOAL_IMAGES = [
  { src: `${DIR}/goal-1.png`, width: 1140, height: 2436 },
  { src: `${DIR}/goal-2.png`, width: 1140, height: 2436 },
  { src: `${DIR}/goal-3.png`, width: 1140, height: 2440 },
  { src: `${DIR}/goal-4.png`, width: 380, height: 812 },
].map((p) => ({ ...p, alt: "Goals screens in the teen app" }));

export const FLOW_IMAGE = {
  src: `${DIR}/flow.png`,
  width: 4096,
  height: 1823,
  alt: "Goals user flow",
};

// building it: six screens in a row
export const BUILD_IMAGES = [
  { src: `${DIR}/build-1.png`, alt: "Create a new goal" },
  { src: `${DIR}/build-2.png`, alt: "Goal confirmation" },
  { src: `${DIR}/build-3.png`, alt: "Past goal details" },
  { src: `${DIR}/build-4.png`, alt: "Active goals list" },
  { src: `${DIR}/build-5.png`, alt: "Goal details, empty" },
  { src: `${DIR}/build-6.png`, alt: "Goal details with some money" },
];
