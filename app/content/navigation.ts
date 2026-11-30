// Old 4-column header items (used by the mobile menu, kept for reference)
export const NAV_ITEMS = [
  { id: "home", title: "Kristina", subtitle: "Khaspekova" },
  {
    id: "works",
    title: "Selected works",
    subtitle: "02/",
  },
  { id: "about", title: "About", subtitle: "03/" },
  { id: "contact", title: "Contact", subtitle: "Get in touch" },
];

// Pill header (Figma, 2026)
// "works" scrolls to the projects on the home page, the others are pages
export interface PillNavItem {
  id: "works" | "experience" | "contact";
  title: string;
  href: string;
}

export const PILL_NAV_ITEMS: PillNavItem[] = [
  { id: "works", title: "Selected works", href: "/#works" },
  { id: "experience", title: "Experience", href: "/experience" },
  { id: "contact", title: "Contact", href: "/contact" },
];
