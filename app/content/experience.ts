// Experience page content (Figma node 7:6779)

export interface ExperienceRole {
  title: string;
  period?: string;
}

export interface ExperienceEntry {
  period: string;
  title: string;
  // grey part after "·" in the title, e.g. "Lecture · CHE design school"
  place?: string;
  roles?: ExperienceRole[];
  // each string is one line
  description?: string[];
}

export const EXPERIENCE_INTRO =
  "I help teams build better products through user‑centered design and beautifully crafted interfaces.";

export const WORK: ExperienceEntry[] = [
  {
    period: "2026 – present",
    title: "Enyring",
    roles: [{ title: "Founding Product Designer" }],
    description: [
      "I lead design across Enyring's battery-swap platform: the rider app, the station screens and the fleet back office. I took it from MVP to a live pilot with Berlin couriers and businesses, and I'm now building the design system that ties it into one product.",
    ],
  },
  {
    period: "2020 – 2025",
    title: "BankingOn",
    roles: [
      { title: "Senior Product Designer", period: "2022 – 2025" },
      { title: "Product Designer", period: "2020 – 2022" },
    ],
    description: [
      "Led design for BankingOn's white-label mobile and web banking apps for credit unions and banks, taking them from MVP to a full platform. The launch lifted user engagement by 20%, and new features reached 34% adoption in their first week.",
    ],
  },
  {
    period: "2018 – 2020",
    title: "EPAM",
    roles: [{ title: "Product Designer" }],
    description: [
      "At EPAM, I designed complex financial applications and an internal QA productivity tool, testing every idea with users before it shipped. The QA tool redesign raised task compliance by 31%, and product refinements lifted engagement by 19%.",
    ],
  },
  {
    period: "2016 – 2018",
    title: "Tokenville",
    roles: [{ title: "Product Designer" }],
    description: [
      "At Tokenville, I designed conversion-focused websites, landing pages and animated onboarding that helped more users complete sign-up.",
    ],
  },
];

export const EDUCATION: ExperienceEntry[] = [
  {
    period: "2007 – 2012",
    title: "Peter the Great St. Petersburg Polytechnic University",
    roles: [{ title: "BA Interaction Design" }],
  },
];

export const TALKS: ExperienceEntry[] = [
  {
    period: "2024",
    title: "Volunteering",
    place: "BenevolentAI",
    description: ["Neurodiversity in IT"],
  },
  {
    period: "2023",
    title: "Lecture",
    place: "CHE design school",
    description: [
      "Interface design —",
      "what is it, what is it for, who and how creates it",
    ],
  },
  {
    period: "2011",
    title: "Research work",
    place: "St.Petersburg Polytechnic University",
    description: [
      "Applied aspects of 3D space in the web environment (publication)",
    ],
  },
];
