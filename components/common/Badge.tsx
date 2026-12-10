import React from "react";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline";
  className?: string;
};

const variantClasses = {
  default: "bg-primaryBlue text-white",
  secondary: "bg-subtleBg text-primaryText",
  outline: "border border-primaryBlue text-primaryBlue hover:bg-primaryBlue/10",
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
