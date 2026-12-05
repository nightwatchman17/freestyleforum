import React from "react"

type BadgeProps = {
  children: React.ReactNode
  variant?: "default" | "secondary" | "outline"
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
}) => {
  const variantClasses = {
    default: "bg-primaryBlue text-white",
    secondary: "bg-secondaryBg text-primaryText",
    outline: "border border-primaryBlue text-primaryBlue hover:bg-primaryBlue/10",
  }

  return (
    <span className={variantClasses[variant]}>
      {children}
    </span>
  )
}

export { Badge, type BadgeProps }