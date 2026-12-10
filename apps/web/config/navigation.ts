export type NavItem = {
  name: string;
  href: string;
};

/** Primary navigation links for Freestyle Forum */
export const navigation: NavItem[] = [
  { name: "Courses", href: "/courses" },
  { name: "Mentors", href: "/mentors" },
  { name: "Math notes", href: "/math-notes" },
  { name: "Why us", href: "/why-us" },
  { name: "FAQ", href: "/faq" },
];
