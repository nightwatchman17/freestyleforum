import React from "react";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  BookOpenIcon,
  CheckCircleIcon,
  CompassIcon,
  TrendingUpIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/common/Icons";

type WhyChooseUsSectionProps = {
  className?: string;
};

const benefits = [
  {
    title: "Structured Learning Paths",
    description:
      "Follow curated roadmaps that guide you from beginner to advanced levels in your programming journey.",
    Icon: CompassIcon,
  },
  {
    title: "Practice-Oriented Learning",
    description:
      "Learn by doing with hands-on exercises and real-world programming challenges after every concept.",
    Icon: CheckCircleIcon,
  },
  {
    title: "Competitive Programming Focus",
    description:
      "Dedicated tracks for competitive programming with regular contests and leaderboard challenges.",
    Icon: TrophyIcon,
  },
  {
    title: "Progress Tracking",
    description:
      "Track your learning progress, solve history, and performance metrics all in one dashboard.",
    Icon: TrendingUpIcon,
  },
  {
    title: "Community Learning",
    description:
      "Join a growing community of programmers, share solutions, and learn from peers.",
    Icon: UsersIcon,
  },
  {
    title: "Expert Guidance",
    description:
      "Access video tutorials and tips from experienced programmers and competitive programming coaches.",
    Icon: BookOpenIcon,
  },
];

export function WhyChooseUsSection({ className }: WhyChooseUsSectionProps) {
  const baseClasses = "py-16 md:py-24";

  return (
    <section
      id="about"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <SectionHeading level={2}>Why Choose freestyleforum?</SectionHeading>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="rounded-lg border border-border/70 bg-white p-6 transition-colors hover:border-primaryBlue/30 dark:border-gray-800 dark:bg-darkSurface dark:hover:border-blue-500/40"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-lightBlue dark:bg-blue-950/60">
                <Icon className="h-5 w-5 text-primaryBlue dark:text-blue-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-primaryText dark:text-white">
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

export default WhyChooseUsSection;
export type { WhyChooseUsSectionProps };
