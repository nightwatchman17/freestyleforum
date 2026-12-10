/** Site configuration for Freestyle Forum */
export const siteConfig = {
  name: "Freestyle Forum",
  shortName: "FreestyleForum",
  tagline: "Sharpen your mind. Solve the hard problems.",
  description:
    "Freestyle Forum offers structured courses in competitive programming and math olympiad preparation. Learn C++, problem solving, data structures, and olympiad math with mentor guidance.",
  url: "https://nightwatchman17.github.io/freestyleforum",
  email: "munmahmud99@gmail.com",
  githubUrl: "https://github.com/nightwatchman17/freestyleforum",
  author: "Freestyle Forum",
} as const;

export type SiteConfig = typeof siteConfig;
