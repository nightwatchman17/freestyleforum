import React from "react";

export type CardProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
  hoverable?: boolean;
};

export function Card({
  children,
  className,
  as: Component = "div",
  hoverable = false,
}: CardProps) {
  const baseClasses =
    "rounded-xl border border-borderDefault bg-surface p-6 transition-all duration-200";
  const hoverClasses = hoverable
    ? "hover:border-accent/40 hover:shadow-md"
    : "";

  return (
    <Component
      className={[baseClasses, hoverClasses, className].filter(Boolean).join(" ")}
    >
      {children}
    </Component>
  );
}
