import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { Card } from "@/components/common/Card";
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
  const baseClasses = "py-16 md:py-24 bg-surfaceElevated";

  return (
    <section
      id="contests"
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="ICPC and contest preparation"
    >
      <Container>
        <SectionHeading level={2}>ICPC and Contest Preparation</SectionHeading>
        <p className="mb-10 max-w-2xl text-lg text-textSecondary">
          Prepare for competitive programming contests and ICPC with specialized
          training in team collaboration, algorithmic thinking, and contest
          strategy.
        </p>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {tracks.map(({ title, description, Icon }) => (
            <Card key={title} hoverable>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accentSoft">
                <Icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-textPrimary">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-textSecondary">
                {description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-8 border-t border-borderDefault pt-8">
          <Link
            href="/#cta"
            className="font-medium text-accent transition-colors hover:underline"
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
