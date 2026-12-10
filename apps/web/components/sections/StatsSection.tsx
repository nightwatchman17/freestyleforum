import React from "react";
import Container from "@/components/layout/Container";
import { Card } from "@/components/common/Card";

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
  const baseClasses =
    "py-16 md:py-20 bg-surfaceElevated border-y border-borderDefault";

  return (
    <section
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Platform statistics"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <div className="mb-2 text-4xl font-bold text-accent md:text-5xl">
                {stat.value}
              </div>
              <div className="mb-1 text-sm font-semibold text-textPrimary">
                {stat.label}
              </div>
              <div className="text-xs text-textMuted">{stat.description}</div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default StatsSection;
export type { StatsSectionProps };
