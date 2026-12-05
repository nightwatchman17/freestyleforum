import React from "react"

type BadgeProps = {
  children: React.ReactNode
  variant?: "default" | "secondary" | "outline"
  className?: string
}

const variantClasses = {
  default: "bg-primaryBlue text-white",
  secondary: "bg-secondaryBg text-primaryText",
  outline: "border border-primaryBlue text-primaryBlue hover:bg-primaryBlue/10",
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  className,
}) => {
  const baseClasses = variantClasses[variant]

  return (
    <span className={className ? `${baseClasses} ${className}` : baseClasses}>
      {children}
    </span>
  )
}

export default Badge
export { Badge, type BadgeProps }