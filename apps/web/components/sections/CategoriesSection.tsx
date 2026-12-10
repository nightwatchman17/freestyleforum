import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { Badge } from "@/components/common/Badge";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  AwardIcon,
  BriefcaseIcon,
  CodeIcon,
  CpuIcon,
  LayersIcon,
  TrophyIcon,
} from "@/components/common/Icons";

type CategoriesSectionProps = {
  className?: string;
};

const categories = [
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    description:
      "Test your skills against programmers worldwide and climb the leaderboards.",
    href: "/#contests",
    Icon: TrophyIcon,
  },
  {
    id: "data-structures-algorithms",
    title: "Data Structures & Algorithms",
    description:
      "Master fundamental and advanced data structures for efficient problem solving.",
    href: "/#courses",
    Icon: LayersIcon,
  },
  {
    id: "icpc-preparation",
    title: "ICPC Preparation",
    description:
      "Prepare for the International Collegiate Programming Contest with specialized training.",
    href: "/#contests",
    Icon: AwardIcon,
  },
  {
    id: "programming-fundamentals",
    title: "Programming Fundamentals",
    description:
      "Build strong foundations in programming concepts and language fundamentals.",
    href: "/#courses",
    Icon: CodeIcon,
  },
  {
    id: "algorithmic-thinking",
    title: "Algorithmic Thinking",
    description:
      "Develop systematic approaches to break down complex problems into solvable steps.",
    href: "/#problem-solving",
    Icon: CpuIcon,
  },
  {
    id: "coding-interview",
    title: "Coding Interview Preparation",
    description:
      "Ace technical interviews with pattern-based problem solving and mock interviews.",
    href: "/#problem-solving",
    Icon: BriefcaseIcon,
  },
];

export function CategoriesSection({ className }: CategoriesSectionProps) {
  const baseClasses = "py-16 md:py-24 relative";

  return (
    <section
      id="categories"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <SectionHeading level={2}>Learning Categories</SectionHeading>
        <p className="mb-10 max-w-2xl text-lg text-secondaryText dark:text-gray-300">
          Choose your learning path and start mastering programming concepts today.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ id, title, description, href, Icon }) => (
            <div
              key={id}
              className="group rounded-lg border border-border/70 bg-white p-6 transition-colors hover:border-primaryBlue/30 hover:bg-lightBlue/40 dark:border-gray-800 dark:bg-darkSurface dark:hover:border-blue-500/40 dark:hover:bg-gray-800/60"
            >
              <Badge className="mb-4 h-9 w-9 justify-center rounded-md">
                <Icon className="h-4 w-4 text-white" />
              </Badge>
              <h3 className="mb-2 text-lg font-semibold text-primaryText dark:text-white">
                {title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-secondaryText dark:text-gray-300">
                {description}
              </p>
              <Link
                href={href}
                className="text-sm font-medium text-primaryBlue transition-colors hover:underline dark:text-blue-400"
              >
                Explore
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CategoriesSection;
export type { CategoriesSectionProps };
