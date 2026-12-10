import React from "react";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  TargetIcon,
  TerminalIcon,
  TrendingUpIcon,
} from "@/components/common/Icons";

type ProblemSolvingSectionProps = {
  className?: string;
};

const highlights = [
  {
    title: "Topic-based Practice",
    description:
      "Practice problems organized by topics and categories for structured learning.",
    Icon: TargetIcon,
  },
  {
    title: "Difficulty Levels",
    description:
      "Problems categorized from beginner to advanced with progressive difficulty.",
    Icon: TrendingUpIcon,
  },
  {
    title: "Algorithm Coverage",
    description:
      "Comprehensive coverage of algorithms from sorting to graph theory.",
    Icon: TerminalIcon,
  },
];

export function ProblemSolvingSection({
  className,
}: ProblemSolvingSectionProps) {
  const baseClasses = "py-16 md:py-24";

  return (
    <section
      id="problem-solving"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <SectionHeading level={2}>Problem Solving Environment</SectionHeading>
        <p className="mb-10 max-w-2xl text-lg text-secondaryText dark:text-gray-300">
          Practice problem-solving with topic-based exercises, difficulty
          levels, and comprehensive algorithm and data structure coverage.
        </p>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {highlights.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="rounded-lg border border-border/70 bg-white p-6 dark:border-gray-800 dark:bg-darkSurface"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primaryBlue/10 dark:bg-blue-950/60">
                <Icon className="h-6 w-6 text-primaryBlue dark:text-blue-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-primaryText dark:text-white">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-secondaryText dark:text-gray-300">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProblemSolvingSection;
export type { ProblemSolvingSectionProps };
