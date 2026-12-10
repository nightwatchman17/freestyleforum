import React from "react";
import Container from "@/components/layout/Container";

type StatsSectionProps = {
  className?: string;
};

const stats = [
  {
    value: "50+",
    label: "Learning Resources",
    description: "Video courses and tutorials",
  },
  {
    value: "200+",
    label: "Practice Problems",
    description: "Code challenges across difficulty levels",
  },
  {
    value: "10K+",
    label: "Active Learners",
    description: "Community of programming students",
  },
  {
    value: "20+",
    label: "Practice Contests",
    description: "Weekly coding competitions",
  },
];

export function StatsSection({ className }: StatsSectionProps) {
  const baseClasses = "py-16 md:py-20 bg-secondaryBg border-y border-border/60";

  return (
    <section
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Platform statistics"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border/60 bg-white p-6 text-center"
            >
              <div className="mb-2 text-4xl font-bold text-primaryBlue md:text-5xl">
                {stat.value}
              </div>
              <div className="mb-1 text-sm font-semibold text-primaryText">
                {stat.label}
              </div>
              <div className="text-xs text-mutedText">{stat.description}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default StatsSection;
export type { StatsSectionProps };
