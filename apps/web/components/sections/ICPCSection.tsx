import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AwardIcon, ClockIcon } from "@/components/common/Icons";

type ICPCSectionProps = {
  className?: string;
};

const tracks = [
  {
    title: "ICPC Preparation",
    description:
      "Structured training paths designed for International Collegiate Programming Contest preparation.",
    Icon: AwardIcon,
  },
  {
    title: "Virtual Contest Practice",
    description:
      "Simulate real contest environments with timed practice sessions.",
    Icon: ClockIcon,
  },
];

export function ICPCSection({ className }: ICPCSectionProps) {
  const baseClasses = "py-16 md:py-24 bg-secondaryBg dark:bg-darkSurface/60";

  return (
    <section
      id="contests"
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="ICPC and contest preparation"
    >
      <Container>
        <SectionHeading level={2}>ICPC and Contest Preparation</SectionHeading>
        <p className="mb-10 max-w-2xl text-lg text-secondaryText dark:text-gray-300">
          Prepare for competitive programming contests and ICPC with specialized
          training in team collaboration, algorithmic thinking, and contest
          strategy.
        </p>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {tracks.map(({ title, description, Icon }) => (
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

        <div className="mt-8 border-t border-border/70 pt-8 dark:border-gray-800">
          <Link
            href="/#cta"
            className="font-medium text-primaryBlue transition-colors hover:underline dark:text-blue-400"
          >
            Prepare for Your Next Contest →
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default ICPCSection;
export type { ICPCSectionProps };
