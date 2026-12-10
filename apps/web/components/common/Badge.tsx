import React from "react";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline";
  className?: string;
};

const variantClasses = {
  default: "bg-primaryBlue text-white",
  secondary: "bg-subtleBg text-primaryText dark:bg-gray-800 dark:text-gray-100",
  outline:
    "border border-primaryBlue text-primaryBlue hover:bg-primaryBlue/10 dark:border-blue-400 dark:text-blue-400",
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
export type { BadgeProps };
