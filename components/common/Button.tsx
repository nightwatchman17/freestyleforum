import React from "react"

type ButtonProps = {
  children: React.ReactNode
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  onClick?: () => void
  asChild?: boolean
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "default",
  size = "md",
  disabled = false,
  onClick,
  asChild = false,
}) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"

  let variantClasses: string
  let bgClass: string
  let textClass: string

  switch (variant) {
    case "outline":
      variantClasses = "border border-input bg-background hover:bg-accent"
      bgClass = "hover:bg-accent/90"
      textClass = "text-accent"
      break
    case "ghost":
      variantClasses = "hover:bg-accent/20"
      bgClass = ""
      textClass = "text-accent"
      break
    default:
      variantClasses = "bg-primaryBlue text-white hover:bg-deepBlue"
      bgClass = "hover:bg-deepBlue"
      textClass = "text-white"
  }

  let sizeClasses: string
  switch (size) {
    case "sm":
      sizeClasses = "h-8 py-2 px-3"
    case "lg":
      sizeClasses = "h-10 py-3 px-8"
    default:
      sizeClasses = "h-9 py-2 px-4"
  }

  if (asChild) {
    return children as React.ReactNode
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${textClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export { Button, type ButtonProps }