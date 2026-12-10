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
  const baseClasses = "pt-20 pb-16 md:pt-28 md:pb-24 relative overflow-hidden";

  return (
    <section
      id="problem-solving"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <SectionHeading level={2}>Problem Solving Environment</SectionHeading>
        <p className="mb-8 max-w-2xl text-lg text-textSecondary">
          Practice problem-solving with topic-based exercises, difficulty
          levels, and comprehensive algorithm and data structure coverage.
        </p>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {highlights.map(({ title, description, Icon }) => (
            <div key={title}>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-accentSoft">
                <Icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-3 text-xl font-medium text-textPrimary">
                {title}
              </h3>
              <p className="text-sm text-textSecondary">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProblemSolvingSection;
export type { ProblemSolvingSectionProps };
