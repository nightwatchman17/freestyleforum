/** Site configuration for freestyleforum */
export const siteConfig = {
  name: "freestyleforum",
  tagline: "Think. Code. Compete. Grow.",
  description:
    "Master problem solving, strengthen your algorithmic thinking, prepare for ICPC, and build your programming future with freestyleforum.",
  url: "https://freestyleforum.dev",
  author: "freestyleforum",
} as const;

export type SiteConfig = typeof siteConfig;
