import React from "react"

type CardProps = {
  children: React.ReactNode
  className?: string
  variant?: "default" | "outlined"
  hasBorder?: boolean
}

const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = "default",
  hasBorder = false,
}) => {
  const variantClasses = {
    default: "bg-white border border-border rounded-md shadow-sm",
    outlined: "border border-border rounded-md p-6",
  }

  return (
    <div
      className={`${variantClasses[variant]} ${className} ${hasBorder && "border"} `}
    >
      {children}
    </div>
  )
}

export { Card, type CardProps }