import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
  level?: 1 | 2 | 3;
  className?: string;
};

const defaultLevelClasses: Record<1 | 2 | 3, string> = {
  1: "text-4xl md:text-5xl font-bold text-textPrimary leading-tight tracking-tight mb-4",
  2: "text-2xl md:text-3xl font-bold text-textPrimary tracking-tight mb-4",
  3: "text-xl font-semibold text-textPrimary mb-4",
};

export function SectionHeading({
  children,
  level = 2,
  className,
}: SectionHeadingProps) {
  const Tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3";
  const baseClasses = defaultLevelClasses[level];

  return (
    <Tag className={className ? `${baseClasses} ${className}` : baseClasses}>
      {children}
    </Tag>
  );
}

export type { SectionHeadingProps };
