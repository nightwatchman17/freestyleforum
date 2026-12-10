export type NavItem = {
  name: string;
  href: string;
};

/** Primary navigation links for freestyleforum */
export const navigation: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/#courses" },
  { name: "Problem Solving", href: "/#problem-solving" },
  { name: "Contests", href: "/#contests" },
  { name: "About Us", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];
