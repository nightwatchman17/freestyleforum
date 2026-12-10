import React from "react";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  BookOpenIcon,
  CodeIcon,
  CompassIcon,
  TrophyIcon,
} from "@/components/common/Icons";

type LearningJourneySectionProps = {
  className?: string;
};

const steps = [
  {
    step: "1",
    label: "Choose Your Learning Path",
    description:
      "Select from structured learning paths based on your goals — whether it's competitive programming, interview preparation, or mastering data structures.",
    Icon: CompassIcon,
  },
  {
    step: "2",
    label: "Learn the Concepts",
    description:
      "Watch video lessons and read concise explanations covering fundamental and advanced programming concepts.",
    Icon: BookOpenIcon,
  },
  {
    step: "3",
    label: "Practice Problems",
    description:
      "Apply what you've learned with hands-on coding exercises, progressing from easy to difficult problems.",
    Icon: CodeIcon,
  },
  {
    step: "4",
    label: "Compete and Improve",
    description:
      "Participate in contests, compare your solutions with others, and track your improvement over time.",
    Icon: TrophyIcon,
  },
];

export function LearningJourneySection({
  className,
}: LearningJourneySectionProps) {
  const baseClasses = "py-16 md:py-24 bg-secondaryBg dark:bg-darkSurface/60";

  return (
    <section className={className ? `${baseClasses} ${className}` : baseClasses}>
      <Container>
        <SectionHeading level={2}>Your Learning Journey</SectionHeading>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ step, label, description, Icon }) => (
            <div
              key={step}
              className="rounded-lg border border-border/70 bg-white p-6 text-center transition-transform hover:scale-[1.01] dark:border-gray-800 dark:bg-darkSurface"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primaryBlue/10 dark:bg-blue-950/60">
                <Icon className="h-6 w-6 text-primaryBlue dark:text-blue-400" />
              </div>
              <div className="mb-2 text-2xl font-bold text-primaryBlue dark:text-blue-400">
                {step}
              </div>
              <h3 className="mb-2 text-base font-semibold text-primaryText dark:text-white">
                {label}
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

export default LearningJourneySection;
export type { LearningJourneySectionProps };
