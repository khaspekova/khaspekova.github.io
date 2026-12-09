// Boucoup case page texts (Figma node 28:7471, 2026 redesign).
// A text block is a grey mono heading and lines of body text; an empty
// string is an empty line. A line can hold <b> for the bold phrases.

import type { ReactNode } from "react";

// used by the other case pages too: plain text lines
export interface TextBlock {
  title: string;
  lines: string[];
}

// Boucoup's own blocks: a line can also hold bold phrases
export interface RichTextBlock {
  title: string;
  lines: ReactNode[];
}

export const INTRO = {
  title: "Boucoup",
  link: "https://www.bankingon.io/boucoup",
  description:
    "is a family banking app that credit unions and banks launch under their own brand. Parents use it to teach teens about money, and the credit union keeps the family's deposits instead of losing them to apps like Greenlight or GoHenry.",
};

export const ROLE: RichTextBlock = {
  title: "Role",
  lines: [
    "Lead designer, working with one senior and one junior designer: MVP, parent and teen apps, admin panel, design system.",
  ],
};

export const TEAM: RichTextBlock = {
  title: "Team",
  lines: [
    "Product Manager,",
    "Engineering team,",
    "UX Copywriter,",
    "UX Research,",
    "2 Product Designers",
  ],
};

export const PROBLEM: RichTextBlock = {
  title: "The problem",
  lines: [
    <>
      BankingOn needed a new product and new revenue, fast. Credit unions
      needed a reason for families to stay. So the question became:{" "}
      <b>
        how might we help parents raise financially literate teens, inside the
        credit union they already trust?
      </b>
    </>,
    "",
    "The brief was simple to say and hard to do. Get to market fast, look like any client's brand, and work for two audiences who want opposite things. Parents want control. Teens want an app that doesn't feel like their parents' bank.",
  ],
};

export const RESEARCH: RichTextBlock = {
  title: "Research",
  lines: [
    "With my PM, I weighed two directions with stakeholders and engineers, by cost and by timeline, and we chose family finances. Then I ran market and competitor research, about 15 interviews with power users and sessions with three key clients, and mapped the parent and teen journeys side by side to see where their needs met and where they pulled apart.",
  ],
};

export const IDEA: RichTextBlock = {
  title: "The idea",
  lines: [
    "One product, three surfaces: a parent app, a teen app, and an admin panel where each credit union sets up its brand without calling us.",
    "",
    <>
      Stakeholders also wanted a complex feature in the first release. It
      would have pushed the launch.{" "}
      <b>Instead of arguing, I built two prototypes</b>, their version and a
      simpler one, and we compared them with engineering by cost and time. The
      simple one shipped on schedule and still did the job.
    </>,
  ],
};

export const SYSTEM: RichTextBlock = {
  title: "One system, many brands",
  lines: [
    "Speed mattered, so I reused what already worked and spent the saved time on what was new: the teen experience and theming. I built the color palettes on Refactoring UI principles, so every client's brand colors held up across the whole app and passed accessibility checks. Later, together with our front-end developers, I moved the system to tokens, so design and code use the same names.",
  ],
};

export const TESTING: RichTextBlock = {
  title: "Testing",
  lines: [
    "Then I put prototypes in front of six users. They told us the colors were too bright and the icons were tilted at different angles. Both were true. Both got fixed.",
  ],
};

export const BUILDING: RichTextBlock = {
  title: "Building it",
  lines: [
    "Engineering built a test version straight from the designs. The admin panel got the best feedback of all, and because everything already lived in the design system, the build went without major surprises.",
    "",
    "In US fintech, legal is part of the design process. I brought them in at the hypothesis stage instead of after the screens were done, which saved us a round of rework.",
  ],
};

export const SIGNING_UP: RichTextBlock = {
  title: "Signing up",
  lines: [
    "Every credit union stores member data and handles security its own way, and a custom sign-up for each would have been slow and expensive. I mapped every login and registration path, for the client and for the member, then ran a session with the team to compare the options by user need, business impact and cost.",
    "",
    <>
      We went with a proven third-party authentication service, merged
      registration with profile setup, and pre-filled parent and teen accounts
      from existing member data. It works in the app, in the browser and
      through SSO.{" "}
      <b>We shipped on time, with a 10% drop-off and over 93% login success.</b>
    </>,
  ],
};

export const OUTCOME: RichTextBlock = {
  title: "Outcome",
  lines: [
    "In the first nine months, seven credit unions signed on and company revenue grew 32%. Weekly demo requests went from 5 to 20, about 87 in total. Engagement rose 20%, and in 2025 Boucoup won the Innovations in Digital Award from CreditUnions.com.",
    "",
    "Next time, I'd test with members of a pilot credit union earlier. Every client's infrastructure has its quirks, and some edge cases only showed up after launch.",
  ],
};

const DIR = "/images/boucoup/v2";
// pictures exported whole from Figma at 2x (card background included)
const V3 = "/images/boucoup/v3";

export const HERO_IMAGE = {
  src: `${DIR}/hero.png`,
  alt: "Boucoup parent and teen app screens",
};

export const USER_FLOW_IMAGE = {
  src: `${DIR}/user-flow.png`,
  alt: "Membership and account linking user flow",
};

// Figma 83:36379: the app in three client themes, full width, 1280 x 609
export const THEMES_IMAGE = {
  src: `${V3}/themes.jpg`,
  alt: "The same screens in berry, green and blue client themes",
};

// registration flow, in the order shown
export const REGISTRATION_IMAGES = [
  { src: `${DIR}/reg-200.png`, alt: "Registration: parent's info form" },
  { src: `${DIR}/reg-202.png`, alt: "Registration: typing the details" },
  { src: `${DIR}/reg-205.png`, alt: "Registration: error message" },
  { src: `${DIR}/reg-204.png`, alt: "Registration: filled form" },
  { src: `${DIR}/reg-error.png`, alt: "Registration: please contact us" },
];

// after Testing: four 580 x 640 cards, two by two
export const TESTING_IMAGES = [
  { src: `${V3}/test1.jpg`, alt: "Interest sliders and Bill Pay / Transfer tiles, before and after" },
  { src: `${V3}/test2.jpg`, alt: "Parent home with the kids' accounts and a liked transaction with a chat" },
  { src: `${V3}/test3.jpg`, alt: "Teen app: saving insights with the trend and a goal" },
  { src: `${V3}/test4.jpg`, alt: "Boucoup card, active and frozen" },
];

// after Building it: the member profile full width (1180 x 640), then
// reporting and quick start side by side (580 x 640 each)
export const ADMIN_IMAGES = {
  profile: { src: `${V3}/admin1.jpg`, alt: "Admin panel: member login and status" },
  reporting: { src: `${V3}/admin2.jpg`, alt: "Admin panel: reporting" },
  quickStart: { src: `${V3}/admin3.jpg`, alt: "Admin panel: quick start, styling the app with the client's brand" },
};

// after Signing up: parent flow map and the login flow, full width, 1280 x 887
export const PARENT_FLOW_IMAGE = {
  src: `${V3}/pflow.jpg`,
  alt: "Parent flow map and the login and biometrics flow",
};
