// Boucoup case page texts (Figma node 28:7471, 2026 redesign).
// A text block is a grey mono heading and lines of body text; an empty
// string is an empty line, lines starting with "- " are list items.

export interface TextBlock {
  title: string;
  lines: string[];
}

export const INTRO = {
  title: "Boucoup",
  link: "https://www.bankingon.io/boucoup",
  description:
    "a white-label family banking app. Credit unions and banks launch it under their own brand, and parents use it to teach teens how to manage money: allowances, chore rewards, savings goals and real-time notifications.",
};

export const ROLE: TextBlock = {
  title: "Role",
  lines: ["Led UX for the MVP app, DS, built the foundation for the admin panel."],
};

export const TEAM: TextBlock = {
  title: "Team",
  lines: [
    "Product Manager,",
    "Engineering team,",
    "UX Copywriter,",
    "UX Research,",
    "2 Product Designers",
  ],
};

export const PROBLEM: TextBlock = {
  title: "The problem",
  lines: [
    "Credit unions and banks wanted to offer families a banking app under their own brand. We had to get a new product to market fast, and every client expected it to look like their own.",
    "",
    "That left one product with three hard constraints:",
    "- Any brand: the same app had to carry dozens of different identities and color schemes",
    "- Two audiences: parents want control and visibility, teens want an app that doesn't feel like their parents' bank",
    "- Hidden complexity: banking rules and client-specific features had to stay out of the way",
  ],
};

export const RESEARCH: TextBlock = {
  title: "Research",
  lines: [
    "Before designing anything, I wanted to know who would actually use the app and what we could reuse.",
    "- Interviewed about 15 power users of our existing product",
    "- Ran sessions with 3 key credit union clients to understand what they needed to sell the app",
    "- Mapped the parent and teen journeys and built personas for both",
    "- Audited the existing product to find components we could reuse instead of rebuilding",
  ],
};

export const IDEA: TextBlock = {
  title: "The idea",
  lines: [
    "One product, three surfaces: a parent app, a teen app and a web admin panel where each credit union sets up its brand and manages the product without our help.",
  ],
};

export const SYSTEM: TextBlock = {
  title: "One system, many brands",
  lines: [
    "Speed mattered, so I started from what already worked. I reused components from the existing product and spent the saved time on what was new: the teen experience and theming.",
    "",
    "For theming, I built custom color palettes based on the principles of Refactoring UI, so each client's brand colors worked across the whole app and passed accessibility testing. Every new component went into the design library and was tested before handoff, and I stayed in close contact with engineers so designs shipped as drawn.",
  ],
};

export const TESTING: TextBlock = {
  title: "Testing",
  lines: [
    "I tested interactive prototypes with 6 current users, then ran group discussions to dig into what they saw. Two changes came straight from those sessions:",
    "- Toned down overly bright colors",
    "- Standardized icon rotation angles so icons looked consistent across the app",
  ],
};

export const BUILDING: TextBlock = {
  title: "Building it",
  lines: [
    "Engineering built a test version from the designs, and admin panel users gave the strongest feedback of all. Because the components and rules already lived in the design system, implementation went through without major issues.",
  ],
};

export const OUTCOME: TextBlock = {
  title: "Outcome",
  lines: [
    "The launch turned Boucoup into a product credit unions asked for:",
    "- Weekly demo requests grew from 5 to 20, about 87 in total",
    "- 5 client integrations completed, each with its own brand on the same system",
    "- User engagement up 20% after launch",
    "- New features reached 34% adoption in their first week",
    "- 97% positive user feedback; teens found the app convenient and engaging",
    "- 2025 Innovations in Digital Award (CreditUnions.com)",
  ],
};

const DIR = "/images/boucoup/v2";

export const HERO_IMAGE = {
  src: `${DIR}/hero.png`,
  alt: "Boucoup parent and teen app screens",
};

export const USER_FLOW_IMAGE = {
  src: `${DIR}/user-flow.png`,
  alt: "Membership and account linking user flow",
};

// four brand themes of the same screens
export const THEME_IMAGES = [
  { src: `${DIR}/theme-1.png`, alt: "The app in a magenta client theme" },
  { src: `${DIR}/theme-2.png`, alt: "The app in a green client theme" },
  { src: `${DIR}/theme-3.png`, alt: "The app in a blue client theme" },
  { src: `${DIR}/theme-4.png`, alt: "The app in an orange client theme" },
];

// registration flow, in the order shown
export const REGISTRATION_IMAGES = [
  { src: `${DIR}/reg-200.png`, alt: "Registration: parent's info form" },
  { src: `${DIR}/reg-202.png`, alt: "Registration: typing the details" },
  { src: `${DIR}/reg-205.png`, alt: "Registration: error message" },
  { src: `${DIR}/reg-204.png`, alt: "Registration: filled form" },
  { src: `${DIR}/reg-error.png`, alt: "Registration: please contact us" },
];

export const PARENT_FLOW_IMAGE = {
  src: `${DIR}/parent-flow.png`,
  alt: "Parent flow map: chore list, chore creation, empty states and chore details",
};

export const ADMIN_IMAGES = {
  login: { src: `${DIR}/admin-login.png`, alt: "Admin panel: member profile" },
  transfers: {
    src: `${DIR}/admin-transfers.png`,
    alt: "Admin panel: scheduled transfers",
  },
  reporting: { src: `${DIR}/admin-reporting.png`, alt: "Admin panel: reporting" },
};

export const OUTCOME_IMAGE = {
  src: `${DIR}/outcome-phone.png`,
  alt: "Teen app: a transfer from a parent with a chat message",
};
