// Enyring case page texts (Figma node 151:43939).
// Only the open part goes here. The texts behind the password are kept in
// private/enyring.json (not in git) and go on the site only encrypted:
//   CASE_PASSWORD='…' node scripts/encrypt-case.mjs enyring

import type { TextBlock } from "@/content/boucoup";

export const INTRO = {
  title: "Enyring",
  link: "https://enyring.eu/",
  description:
    "is a Berlin startup building battery swapping for e-bikes. Instead of waiting for a charge, a rider swaps a flat battery for a full one at a station in under half a minute. I'm the only product designer, which sounds lonely and is mostly busy.",
};

export const ROLE: TextBlock = {
  title: "Role",
  lines: [
    "Led design for the app, the design system, support design of back office, website, shape of Fleet Management MVP.",
  ],
};

export const TEAM: TextBlock = {
  title: "Team",
  lines: [
    "CEO, Head of Service Design, Head of Product, engineering team, development partners",
  ],
};

// the first text after the video, shown fading out above the password field
export const TEASER: TextBlock = {
  title: "Five systems, one button",
  lines: [
    "A swap looks simple. Underneath, the battery, the motor, an IoT tracker, the station and the app all talk to each other, and each has its own backend and its own team. The app is the one place where they have to look like one thing. Riders don't care which system failed. They just see that the bike didn't start.",
  ],
};

// 1920px copy of 260708_Enyring_Main_16x9_Clean.mp4 (4 Mbit/s, 21 MB)
export const VIDEO = {
  src: "/videos/enyring-main.mp4",
  poster: "/images/enyring/video-poster.jpg",
  alt: "A rider brings an e-bike to an Enyring swap station",
};
