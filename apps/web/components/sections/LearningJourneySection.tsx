import React from "react";
import Container from "@/components/layout/Container";
import { Card } from "@/components/common/Card";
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
  const baseClasses = "pt-20 pb-16 md:pt-28 md:pb-24 relative overflow-hidden";

  return (
    <section className={className ? `${baseClasses} ${className}` : baseClasses}>
      <Container>
        <SectionHeading level={2}>Your Learning Journey</SectionHeading>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {steps.map(({ step, label, description, Icon }) => (
            <Card key={step} hoverable className="text-center hover:scale-[1.01]">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accentSoft">
                <Icon className="h-6 w-6 text-accent" />
              </div>
              <div className="mb-2 text-3xl font-bold text-accent">{step}</div>
              <h3 className="mb-2 text-base font-semibold text-textPrimary">
                {label}
              </h3>
              <p className="text-sm leading-relaxed text-textSecondary">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default LearningJourneySection;
export type { LearningJourneySectionProps };
