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
  const baseClasses = "pt-20 pb-16 md:pt-28 md:pb-24 relative overflow-hidden";

  return (
    <section
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Platform statistics"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg bg-surface/50 p-6 text-center backdrop-blur-sm"
            >
              <div className="mb-2 text-4xl font-bold text-accent md:text-5xl">
                {stat.value}
              </div>
              <div className="mb-1 text-sm font-medium text-textSecondary">
                {stat.label}
              </div>
              <div className="text-xs text-textMuted">{stat.description}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default StatsSection;
export type { StatsSectionProps };
