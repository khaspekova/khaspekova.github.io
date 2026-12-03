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
    "is a family banking app that credit unions and banks launch under their own brand. Parents use it to teach teens about money: allowances, chore rewards, savings goals, real-time notifications. I led the design from the first MVP to a platform live with several credit unions.",
};

export const ROLE: TextBlock = {
  title: "Role",
  lines: [
    'Led design for the MVP app, the design system and the admin panel.',
  ],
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
    "The brief was simple to say and hard to do. Get to market fast, look like any client's brand, and work for two audiences who want opposite things. Parents want control. Teens want an app that doesn't feel like their parents' bank.",
  ],
};

export const RESEARCH: TextBlock = {
  title: "Research",
  lines: [
    'I started with about 15 interviews with power users of our existing product and sessions with three key clients, then mapped the parent and teen journeys side by side to see where their needs met and where they pulled apart.',
  ],
};

export const IDEA: TextBlock = {
  title: "The idea",
  lines: [
    'One product, three surfaces: a parent app, a teen app, and an admin panel where each credit union sets up its brand without calling us.',
  ],
};

export const SYSTEM: TextBlock = {
  title: "One system, many brands",
  lines: [
    "Speed mattered, so I reused what already worked and spent the saved time on what was new: the teen experience and theming. I built the color palettes on Refactoring UI principles, so every client's brand colors held up across the whole app and passed accessibility checks.",
  ],
};

export const TESTING: TextBlock = {
  title: "Testing",
  lines: [
    'Then I put prototypes in front of six users. They told us the colors were too bright and the icons were tilted at different angles. Both were true. Both got fixed.',
  ],
};

export const BUILDING: TextBlock = {
  title: "Building it",
  lines: [
    'Engineering built a test version straight from the designs. The admin panel got the best feedback of all, and because everything already lived in the design system, the build went without major surprises.',
  ],
};

export const OUTCOME: TextBlock = {
  title: "Outcome",
  lines: [
    'Weekly demo requests went from 5 to 20, about 87 in total. Five credit unions launched on the same system, each with its own brand. Engagement rose 20%, new features reached 34% adoption in their first week, and in 2025 Boucoup won the Innovations in Digital Award from CreditUnions.com.',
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
