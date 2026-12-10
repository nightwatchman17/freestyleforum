import React from "react";

type BadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "beginner"
  | "intermediate"
  | "advanced";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-accent text-white",
  secondary: "bg-surfaceSubtle text-textPrimary border border-borderDefault",
  outline:
    "border border-accent text-accent hover:bg-accentSoft",
  beginner:
    "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300",
  intermediate:
    "border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/60 dark:text-amber-300",
  advanced:
    "border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-blue-300",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const baseClasses = `inline-flex items-center ${variantClasses[variant]}`;

  return (
    <span className={className ? `${baseClasses} ${className}` : baseClasses}>
      {children}
    </span>
  );
}

export default Badge;
export type { BadgeProps, BadgeVariant };
