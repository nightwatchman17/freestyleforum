import React from "react";

type ContainerProps = {
  className?: string;
  fluid?: boolean;
  children?: React.ReactNode;
};

export default function Container({
  className,
  fluid = false,
  children,
}: ContainerProps) {
  const widthClass = fluid ? "max-w-full" : "max-w-7xl";
  const baseClasses = `${widthClass} mx-auto px-4 sm:px-6 lg:px-8`;

  return (
    <div className={className ? `${baseClasses} ${className}` : baseClasses}>
      {children}
    </div>
  );
}
