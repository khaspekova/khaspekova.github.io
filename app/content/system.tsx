// Design system case page texts (Figma node 131:5230, 2026 redesign).
// A text block is a grey mono heading and lines of body text;
// **text** inside a line is shown in semibold.

import type { TextBlock } from "@/content/boucoup";

export const INTRO = {
  title: "Design system",
  description:
    "is the system behind Boucoup: one set of components that every credit union's brand runs on, on mobile and web. I built it while the product was being built, so the system and the screens grew up together.",
};

export const ROLE: TextBlock = {
  title: "Role",
  lines: ["Lead designer: UI, accessibility, usability testing, design system."],
};

export const TEAM: TextBlock = {
  title: "Team",
  lines: ["Product Manager, Engineering team,", "UX Copywriter"],
};

export const PROBLEM: TextBlock = {
  title: "The problem",
  lines: [
    "Every client wanted Boucoup to look like their own bank. Engineering wanted to build each screen once. Both were right, and the deadline didn't leave room for two versions of anything. The system had to exist before the screens that needed it.",
  ],
};

export const LOOKING: TextBlock = {
  title: "Looking around",
  lines: [
    "I started where most people do: Shopify, Apple, Google. Great ideas, enormous scope, built for organizations many times our size. **We didn't need a bigger system. We needed one a small team could keep alive.**",
  ],
};

export const ATOMS: TextBlock = {
  title: "Atoms first",
  lines: [
    "Atomic Design gave me the structure. Instead of drawing a new component every time a screen asked for one, I built from the smallest parts up: colors and type, then buttons and inputs, then cards and whole sections.",
  ],
};

export const SIMPLE: TextBlock = {
  title: "Simple on purpose",
  lines: [
    "Boucoup is heavy on content: balances, transactions, goals. So the visual layer stays quiet. **For a new product, familiar beats impressive.** People should recognize the patterns, not stop to admire them.",
  ],
};

export const ACCESSIBILITY: TextBlock = {
  title: "Accessibility",
  lines: [
    "Accessibility sat entirely with design, so it went into the components themselves. Contrast, readability and navigation were checked against WCAG before a component entered the library, not after a screen shipped.",
  ],
};

export const HANDOFF: TextBlock = {
  title: "Handoff",
  lines: [
    "Handoff was where things got lost. I teamed up with a front-end developer, and we put tokens, CSS classes and code snippets straight into the Figma file. **The best handoff is the one that needs no explaining.**",
  ],
};

export const OUTCOME: TextBlock = {
  title: "Outcome",
  lines: [
    "Engineers spent less time coding new components, handoff needed less explaining, and QA had less back and forth. The coded product finally looked like the designs, and every white-label brand runs on the same system.",
  ],
};

const DIR = "/images/system/v2";

// Figma 131:5263: the components, full width (1280 x 604)
export const HERO_IMAGE = {
  src: `${DIR}/hero-wide.jpg`,
  width: 2560,
  height: 1208,
  alt: "Boucoup components: cards, inputs, buttons and screens",
};

// Figma 420:51678: the checklist in a window on a watercolour card
// (1180 x 636), exported whole
export const CHECKLIST_IMAGE = {
  src: `${DIR}/checklist-card.jpg`,
  width: 2360,
  height: 1272,
  alt: "Design system checklist",
};

export const GUIDELINES_IMAGE = {
  src: `${DIR}/guidelines.png`,
  width: 4096,
  height: 2384,
  alt: "Illustration guidelines",
};

// token chain: value → primitive → semantic → component (Figma 155:46440)
export const TOKENS_IMAGE = {
  src: `${DIR}/tokens.png`,
  width: 3759,
  height: 1558,
  alt: "Design tokens: value, primitive, semantic and component-specific tokens",
};

// six tiles: account picker, styles, icons, date pickers, colour tokens, illustration
// style (Figma 420:51677)
export const COLLAGE_IMAGE = {
  src: `${DIR}/collage.jpg`,
  width: 2362,
  height: 1150,
  alt: "Parts of the system: account picker, styles, icons, date pickers, colour tokens and illustration style",
};

// the style board: app screen, type scale, colours and icons
export const BOARD = {
  appScreen: {
    src: `${DIR}/app-screen.png`,
    width: 380,
    height: 808,
    alt: "Teen app home screen",
  },
  menu: { src: `${DIR}/menu.png`, width: 472, height: 470, alt: "Menu" },
  iconKey: `${DIR}/icon-key.png`,
  iconPhone: `${DIR}/icon-phone.png`,
  iconSms: `${DIR}/icon-sms.png`,
  iconGa: `${DIR}/icon-ga.svg`,
  type: [
    { name: "H1", size: "32px", height: "44px", weight: "900" },
    { name: "H2", size: "28px", height: "36px", weight: "900" },
    { name: "Bold Header", size: "18px", height: "26px", weight: "Bold" },
    { name: "Overline Bold", size: "12px", height: "18px", weight: "Bold" },
  ],
};

// under Handoff: two 580 x 640 cards side by side (Figma 418:50953 and
// 418:50959), exported whole with their card background
export const HANDOFF_IMAGES = [
  {
    src: `${DIR}/handoff-tokens.jpg`,
    alt: "Tokens table in the Figma file: names, values and code",
  },
  {
    src: `${DIR}/handoff-code.jpg`,
    alt: "Breakpoint media queries as code snippets in the Figma file",
  },
];
