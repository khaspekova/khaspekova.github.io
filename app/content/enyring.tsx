// Enyring case page texts (Figma node 151:43939).
// Only the open part goes here. The rest (texts, pictures, videos) is kept in
// private/enyring.json and private/enyring-media (not in git) and goes on the
// site only encrypted:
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
  title: "The problem",
  lines: [
    "When I joined, the app had been built one feature at a time, with no logic a rider could follow. People didn't know what to tap or what a button did. For a hardware product, the app is the first thing a rider touches, so every unclear screen turned into frustration and worry about the bike itself.",
  ],
};

// 1920px copy of 260708_Enyring_Main_16x9_Clean.mp4 (4 Mbit/s, 21 MB)
export const VIDEO = {
  src: "/videos/enyring-main.mp4",
  poster: "/images/enyring/video-poster.jpg",
  alt: "A rider brings an e-bike to an Enyring swap station",
};
