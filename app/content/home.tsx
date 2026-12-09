export type ProjectCategory = "mobile" | "web" | "design-system";

export const PROJECT_FILTERS: { id: ProjectCategory | "all"; title: string }[] =
  [
    { id: "all", title: "All" },
    { id: "mobile", title: "Mobile" },
    { id: "web", title: "Web" },
    { id: "design-system", title: "Design System" },
  ];

export interface HoverLayer {
  src: string;
  left: string;
  top: string;
  width: string;
  /** only when the picture has to be cropped to its box */
  height?: string;
  /** corner rounding, when it is not the usual 10px */
  radius?: string;
}

export interface HomeSection {
  /** product name, e.g. "Mobile App" */
  title: string;
  /** company, shown in gray after the title */
  company: string;
  /** which filter tabs show this project */
  categories: ProjectCategory[];
  description: string;
  img: {
    src: string;
    isPriorityImage?: boolean;
    /** a looping video on top of the phone in the picture */
    video?: { src: string; poster: string };
    /** parts of the picture in colour, shown over the grey picture on
     * hover; positions in % of the 880×570 card (from Figma) */
    hoverLayers?: HoverLayer[];
    /** the colour palette puzzle on top (Design System card) */
    palette?: boolean;
    /** on hover the picture under the hover layers gets darker, so the
     * coloured phones stand out from the background */
    darkenOnHover?: boolean;
  };
  /** case page; without it the image is not a link */
  href?: string;
  externalUrl?: string;
  /** link text after "See it live:" */
  externalLabel?: string;
  /** text inside the custom cursor when hovering the image */
  cursorText?: string;
}

// Project images: exported from Figma at 880×570 @2x
export const HOME_SECTIONS: HomeSection[] = [
  {
    title: "E-bike battery-swap platform",
    company: "Enyring",
    href: "/enyring",
    categories: ["mobile", "web"],
    description:
      "I led design end to end across three surfaces: the rider app, the station screens, and the back office for operators. I took the product from concept to a live pilot with couriers and businesses in Berlin. In its first six weeks, riders covered 3,370 km over 1,095 rides and completed 217 swaps, with a median swap time of about 23 seconds.",
    externalUrl: "https://enyring.eu/",
    externalLabel: "enyring.eu",
    img: {
      src: "/images/home/project_enyring.jpg",
      isPriorityImage: true,
      video: {
        src: "/videos/enyring-home.mp4",
        poster: "/images/home/enyring-home-poster.jpg",
      },
      darkenOnHover: true,
      // Figma 400:36712: the three phones in their own colours
      hoverLayers: [
        {
          src: "/images/home/enyring-phones-color.png",
          left: "6.932%",
          top: "5.965%",
          width: "86.25%",
          radius: "0",
        },
      ],
    },
  },
  {
    title: "Mobile App",
    company: "Boucoup",
    href: "/boucoup",
    categories: ["mobile"],
    description:
      "Boucoup is a white-label platform that lets credit unions and banks offer their own mobile app, where parents teach teens how to manage money. I led design end to end, taking the product from its first MVP to a full platform. The launch lifted user engagement by 20%, and new features reached 34% adoption in their first week.",
    externalUrl: "https://www.bankingon.io/boucoup",
    externalLabel: "bankingon.io",
    img: {
      src: "/images/home/project_boucoup.jpg",
      // Figma 1:61
      hoverLayers: [
        {
          src: "/images/home/boucoup-phone-color.png",
          left: "30.774%",
          top: "6.147%",
          width: "38.576%",
        },
      ],
    },
  },
  {
    title: "Saving feature",
    company: "Boucoup",
    href: "/saving-feature",
    categories: ["mobile"],
    description:
      "a tool that incentivises the child to save money and allows the parents teach them be less wasteful.",
    externalUrl:
      "https://apps.apple.com/us/app/affinity-plus-youth-banking/id6472478242",
    externalLabel: "yth banking app",
    img: {
      src: "/images/home/project_saving.jpg",
      // Figma 1:81
      hoverLayers: [
        {
          src: "/images/home/saving-phone-color.png",
          left: "30.791%",
          top: "7.833%",
          width: "38.542%",
        },
      ],
    },
  },
  {
    title: "Design System",
    company: "Boucoup",
    href: "/design-system",
    categories: ["design-system"],
    description:
      "During the strategic planning phase of the Boucoup project, I identified a critical need for a scalable design foundation. The project requirements revealed that success would depend on creating an intuitive, adaptable design system capable of supporting white-label customization while maintaining seamless design-to-code consistency.",
    img: {
      // background only; the palette on it is PalettePuzzle (Figma 1:97)
      src: "/images/home/system-bg.jpg",
      palette: true,
    },
  },
  {
    title: "Mobile and Web app",
    company: "Lebard",
    categories: ["mobile", "web"],
    description:
      "product that determines the approximate cost of options, helps with management and selling options.",
    externalUrl: "https://apps.apple.com/us/app/lebard/id6748703164",
    externalLabel: "lebard.ai",
    cursorText: "coming soon",
    img: {
      src: "/images/home/project_lebard.jpg",
      darkenOnHover: true,
      // Figma 1:121 (iPad, 546x768 at 243,46) and 5:5730 (phone,
      // 298x635 at 163,75, on top)
      hoverLayers: [
        {
          src: "/images/home/lebard-ipad-color.png",
          left: "27.614%",
          top: "8.07%",
          width: "62.045%",
        },
        {
          src: "/images/home/lebard-phone-color.jpg",
          left: "18.523%",
          top: "13.158%",
          width: "33.864%",
          // 59px corners: in % of this 298 x 635px picture, so they
          // scale with the card
          radius: "19.799% / 9.291%",
        },
      ],
    },
  },
];
